#!/usr/bin/env python3
"""
Génère supabase/seed_corpus_v4.sql et src/lib/corpus-v4.ts
à partir de Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx.
"""

import json
import re
import unicodedata
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

EXCEL_PATH = Path(
    "/home/ensimag/Téléchargements/MASTER_AI/NUIT_INFO/Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx"
)
ROOT_DIR = Path("/home/ensimag/Téléchargements/MASTER_AI/NUIT_INFO/musee-futur")
SQL_OUT = ROOT_DIR / "supabase" / "seed_corpus_v4.sql"
TS_OUT = ROOT_DIR / "src" / "lib" / "corpus-v4.ts"

NS = {"s": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def col_idx(ref: str) -> int:
    m = re.match(r"([A-Z]+)", ref)
    if not m:
        return 0
    idx = 0
    for ch in m.group(1):
        idx = idx * 26 + (ord(ch) - ord("A") + 1)
    return idx - 1


def read_xlsx(path: Path) -> dict[str, list[list[str]]]:
    out: dict[str, list[list[str]]] = {}
    with zipfile.ZipFile(path) as z:
        shared: list[str] = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("s:si", NS):
                shared.append(
                    "".join(
                        t.text or ""
                        for t in si.iter(
                            "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"
                        )
                    )
                )
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rel_map = {r.attrib["Id"]: r.attrib["Target"] for r in rels}
        for sh in wb.findall(".//s:sheet", NS):
            name = sh.attrib["name"]
            rid = sh.attrib[
                "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
            ]
            tpath = rel_map[rid].lstrip("/")
            if not tpath.startswith("xl/"):
                tpath = "xl/" + tpath
            sroot = ET.fromstring(z.read(tpath))
            rows: list[list[str]] = []
            for row in sroot.findall(".//s:row", NS):
                rd: dict[int, str] = {}
                for c in row.findall("s:c", NS):
                    ci = col_idx(c.attrib.get("r", "A1"))
                    t = c.attrib.get("t")
                    v = c.find("s:v", NS)
                    is_el = c.find("s:is", NS)
                    val = ""
                    if t == "s" and v is not None and v.text is not None:
                        val = shared[int(v.text)]
                    elif t == "inlineStr" and is_el is not None:
                        val = "".join(
                            x.text or ""
                            for x in is_el.iter(
                                "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"
                            )
                        )
                    elif v is not None and v.text is not None:
                        val = v.text
                    rd[ci] = val.strip()
                if rd and any(v for v in rd.values()):
                    max_c = max(rd.keys())
                    rows.append([rd.get(i, "") for i in range(max_c + 1)])
            out[name] = rows
    return out


def slugify(text: str) -> str:
    norm = unicodedata.normalize("NFD", text.lower())
    norm = "".join(ch for ch in norm if unicodedata.category(ch) != "Mn")
    norm = re.sub(r"[^a-z0-9]+", "-", norm).strip("-")
    return norm[:72] or "objet"


def sql_str(val: str) -> str:
    return "'" + val.replace("'", "''") + "'"


def resolve_local_image(title: str, year: int) -> str:
    t = title.lower()
    if "crispr" in t:
        return "/images/exhibits/crispr-2012.webp"
    if "alphafold" in t:
        return "/images/exhibits/alphafold-2020.webp"
    if "james webb" in t or "jwst" in t:
        return "/images/exhibits/jwst-2022.webp"
    if "lhc" in t or "hadrons" in t or "higgs" in t:
        return "/images/exhibits/lhc-2008.webp"
    if "ligo" in t or "gravitationnelle" in t:
        return "/images/exhibits/ligo-2015.webp"
    if "ips" in t or "pluripotentes" in t:
        return "/images/exhibits/ips-2006.webp"
    if "reprap" in t or ("impression 3d" in t and year <= 2015):
        return "/images/exhibits/reprap-2010.webp"
    if "webassembly" in t:
        return "/images/exhibits/wasm-2017.webp"
    if "pérovskite" in t or "perovskite" in t:
        return "/images/exhibits/perovskite-2023.webp"
    if "sodium" in t:
        return "/images/exhibits/sodium-2025.webp"
    if "mycélium" in t or "mycelium" in t:
        return "/images/exhibits/mycelium-2031.webp"
    if "corail" in t or "récif" in t:
        return "/images/exhibits/corail-2042.webp"
    return ""


def clamp_year(val: str, default: int = 2024) -> int:
    m = re.search(r"(19\d{2}|20\d{2})", val or "")
    if not m:
        return default
    y = int(m.group(1))
    return max(2006, min(2046, y))


def main() -> None:
    sheets = read_xlsx(EXCEL_PATH)

    # 1. Expositions
    exp_rows = sheets["Expositions"][1:]
    expositions = []
    exp_by_id = {}
    for r in exp_rows:
        r = r + [""] * (7 - len(r))
        exp = {
            "id": r[0],
            "name": r[1],
            "theme": r[2],
            "type": r[3] or "Permanente",
            "description": r[4],
            "period_covered": r[5] or "2006 – 2046",
        }
        expositions.append(exp)
        exp_by_id[exp["id"]] = exp

    # 2. Documents
    doc_rows = sheets["Documents"][1:]
    documents = []
    doc_by_id = {}
    for r in doc_rows:
        r = r + [""] * (17 - len(r))
        doc_id = r[0]
        year = clamp_year(r[4], 2024)
        doc = {
            "excel_id": doc_id,
            "id": f"doc-{doc_id.lower()}",
            "title": r[1],
            "author": r[2],
            "source": r[3] or r[2],
            "published_at": r[4],
            "category": r[5] or "Archive",
            "doc_type": r[6],
            "language": r[7] or "FR",
            "content": r[8] or r[1],
            "keywords": r[9],
            "reliability": r[11] or "A",
            "source_nature": r[12],
            "reuse_rights": r[13],
            "pdf_filename": r[14],
            "year": year,
            "added_by": "Corpus v4",
            "created_at": "2026-12-03T18:00:00.000Z",
        }
        documents.append(doc)
        doc_by_id[doc_id] = doc

    # 3. Objets -> Exhibits
    obj_rows = sheets["Objets"][1:]
    exhibits = []
    used_slugs: set[str] = set()
    for r in obj_rows:
        r = r + [""] * (16 - len(r))
        obj_id = r[0]
        title = r[1]
        year = clamp_year(r[2], 2026)
        era = "2006-2026" if year <= 2026 else "2027-2046"
        inventor = r[3] or "Collectif scientifique"
        country = r[4]
        exp_id = r[5]
        hall = exp_by_id.get(exp_id, {}).get("name", r[6] or "Galerie Générale")
        status_label = r[7] or "Réel"
        trust_status = "verified" if status_label.startswith("Réel") else "uncertain"
        impact_score = (
            92
            if status_label == "Réel"
            else 86
            if "projet" in status_label.lower()
            else 82
            if "Prévision" in status_label
            else 78
        )
        summary = r[8] or title
        why_success = r[9]
        fun_fact = r[10]
        details_parts = [summary]
        if why_success:
            details_parts.append(f"Pourquoi c'est une réussite : {why_success}")
        if fun_fact:
            details_parts.append(f"Le saviez-vous ? {fun_fact}")
        details = "\n\n".join(details_parts)

        doc_refs = [d.strip() for d in re.split(r"[;,]", r[11]) if d.strip()]
        source_url = ""
        for dref in doc_refs:
            if dref in doc_by_id and doc_by_id[dref]["source"].startswith("http"):
                source_url = doc_by_id[dref]["source"]
                break
        if not source_url and r[13]:
            source_url = r[13]

        base_slug = slugify(f"{title}-{year}")
        slug = base_slug
        if slug in used_slugs:
            slug = f"{base_slug}-{obj_id.lower()}"
        used_slugs.add(slug)

        image_url = resolve_local_image(title, year)
        if not image_url and r[14].startswith(("http://", "https://", "/")):
            image_url = r[14]

        exhibits.append(
            {
                "id": f"exh-{obj_id.lower()}",
                "excel_id": obj_id,
                "exposition_id": exp_id,
                "slug": slug,
                "title": title,
                "year": year,
                "era": era,
                "hall": hall,
                "inventor": inventor,
                "country": country,
                "status_label": status_label,
                "summary": summary,
                "details": details,
                "why_success": why_success,
                "fun_fact": fun_fact,
                "keywords": r[12],
                "source_url": source_url,
                "wikipedia_url": r[13],
                "image_url": image_url,
                "doc_ids": doc_refs,
                "impact_score": impact_score,
                "trust_status": trust_status,
            }
        )

    # 4. Extraits_RAG
    rag_rows = sheets["Extraits_RAG"][1:]
    rag_excerpts = []
    for r in rag_rows:
        r = r + [""] * (8 - len(r))
        rag_excerpts.append(
            {
                "id": r[0],
                "excel_object_id": r[1],
                "excel_doc_id": r[3],
                "info_type": r[5] or "Fait",
                "content": r[6],
            }
        )

    # Write SQL seed
    sql_lines = [
        "-- Seed complet généré depuis Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx",
        f"-- {len(expositions)} expositions, {len(exhibits)} objets, {len(documents)} documents, {len(rag_excerpts)} extraits RAG",
        "-- À exécuter dans Supabase -> SQL Editor après schema.sql ou migration_v4_corpus.sql",
        "",
        "BEGIN;",
        "",
    ]

    for e in expositions:
        sql_lines.append(
            "INSERT INTO expositions (id, name, theme, type, description, period_covered) VALUES ("
            f"{sql_str(e['id'])}, {sql_str(e['name'])}, {sql_str(e['theme'])}, "
            f"{sql_str(e['type'])}, {sql_str(e['description'])}, {sql_str(e['period_covered'])}"
            ") ON CONFLICT (id) DO UPDATE SET "
            "name = EXCLUDED.name, theme = EXCLUDED.theme, type = EXCLUDED.type, "
            "description = EXCLUDED.description, period_covered = EXCLUDED.period_covered;"
        )
    sql_lines.append("")

    for ex in exhibits:
        arr = (
            "ARRAY[" + ", ".join(sql_str(d) for d in ex["doc_ids"]) + "]::TEXT[]"
            if ex["doc_ids"]
            else "'{}'::TEXT[]"
        )
        sql_lines.append(
            "INSERT INTO exhibits (excel_id, exposition_id, slug, title, year, era, hall, inventor, country, status_label, summary, details, why_success, fun_fact, keywords, source_url, wikipedia_url, image_url, doc_ids, impact_score, trust_status) VALUES ("
            f"{sql_str(ex['excel_id'])}, {sql_str(ex['exposition_id'])}, {sql_str(ex['slug'])}, {sql_str(ex['title'])}, "
            f"{ex['year']}, {sql_str(ex['era'])}, {sql_str(ex['hall'])}, {sql_str(ex['inventor'])}, "
            f"{sql_str(ex['country'])}, {sql_str(ex['status_label'])}, {sql_str(ex['summary'])}, {sql_str(ex['details'])}, "
            f"{sql_str(ex['why_success'])}, {sql_str(ex['fun_fact'])}, {sql_str(ex['keywords'])}, {sql_str(ex['source_url'])}, "
            f"{sql_str(ex['wikipedia_url'])}, {sql_str(ex['image_url'])}, {arr}, {ex['impact_score']}, {sql_str(ex['trust_status'])}"
            ") ON CONFLICT (slug) DO UPDATE SET "
            "excel_id = EXCLUDED.excel_id, exposition_id = EXCLUDED.exposition_id, title = EXCLUDED.title, "
            "year = EXCLUDED.year, era = EXCLUDED.era, hall = EXCLUDED.hall, inventor = EXCLUDED.inventor, "
            "country = EXCLUDED.country, status_label = EXCLUDED.status_label, summary = EXCLUDED.summary, "
            "details = EXCLUDED.details, why_success = EXCLUDED.why_success, fun_fact = EXCLUDED.fun_fact, "
            "keywords = EXCLUDED.keywords, source_url = EXCLUDED.source_url, wikipedia_url = EXCLUDED.wikipedia_url, "
            "image_url = CASE WHEN exhibits.image_url <> '' THEN exhibits.image_url ELSE EXCLUDED.image_url END, "
            "doc_ids = EXCLUDED.doc_ids, impact_score = EXCLUDED.impact_score, trust_status = EXCLUDED.trust_status;"
        )
    sql_lines.append("")

    for d in documents:
        sql_lines.append(
            "INSERT INTO museum_documents (excel_id, title, category, year, source, author, published_at, doc_type, language, keywords, reliability, source_nature, reuse_rights, pdf_filename, content, added_by) VALUES ("
            f"{sql_str(d['excel_id'])}, {sql_str(d['title'])}, {sql_str(d['category'])}, {d['year']}, "
            f"{sql_str(d['source'])}, {sql_str(d['author'])}, {sql_str(d['published_at'])}, {sql_str(d['doc_type'])}, "
            f"{sql_str(d['language'])}, {sql_str(d['keywords'])}, {sql_str(d['reliability'])}, {sql_str(d['source_nature'])}, "
            f"{sql_str(d['reuse_rights'])}, {sql_str(d['pdf_filename'])}, {sql_str(d['content'])}, {sql_str(d['added_by'])}"
            ") ON CONFLICT (excel_id) DO UPDATE SET "
            "title = EXCLUDED.title, category = EXCLUDED.category, year = EXCLUDED.year, source = EXCLUDED.source, "
            "author = EXCLUDED.author, published_at = EXCLUDED.published_at, doc_type = EXCLUDED.doc_type, "
            "language = EXCLUDED.language, keywords = EXCLUDED.keywords, reliability = EXCLUDED.reliability, "
            "source_nature = EXCLUDED.source_nature, reuse_rights = EXCLUDED.reuse_rights, "
            "pdf_filename = EXCLUDED.pdf_filename, content = EXCLUDED.content;"
        )
    sql_lines.append("")

    for rx in rag_excerpts:
        sql_lines.append(
            "INSERT INTO rag_excerpts (id, excel_object_id, excel_doc_id, info_type, content) VALUES ("
            f"{sql_str(rx['id'])}, {sql_str(rx['excel_object_id'])}, {sql_str(rx['excel_doc_id'])}, "
            f"{sql_str(rx['info_type'])}, {sql_str(rx['content'])}"
            ") ON CONFLICT (id) DO UPDATE SET "
            "excel_object_id = EXCLUDED.excel_object_id, excel_doc_id = EXCLUDED.excel_doc_id, "
            "info_type = EXCLUDED.info_type, content = EXCLUDED.content;"
        )

    sql_lines.extend(
        [
            "",
            "-- Relier les UUID exhibits et museum_documents dans rag_excerpts",
            "UPDATE rag_excerpts r SET exhibit_id = e.id FROM exhibits e WHERE r.excel_object_id = e.excel_id AND r.exhibit_id IS NULL;",
            "UPDATE rag_excerpts r SET document_id = d.id FROM museum_documents d WHERE r.excel_doc_id = d.excel_id AND r.document_id IS NULL;",
            "",
            "COMMIT;",
            "",
        ]
    )

    SQL_OUT.write_text("\n".join(sql_lines), encoding="utf-8")

    # Write TypeScript corpus
    ts_exhibits = [
        {
            "id": ex["id"],
            "slug": ex["slug"],
            "title": ex["title"],
            "year": ex["year"],
            "era": ex["era"],
            "hall": ex["hall"],
            "inventor": ex["inventor"],
            "summary": ex["summary"],
            "details": ex["details"],
            "source_url": ex["source_url"],
            "image_url": ex["image_url"],
            "impact_score": ex["impact_score"],
            "trust_status": ex["trust_status"],
        }
        for ex in exhibits
    ]
    ts_docs = [
        {
            "id": d["id"],
            "title": d["title"],
            "category": d["category"],
            "year": d["year"],
            "source": d["source"],
            "content": d["content"],
            "added_by": d["added_by"],
            "created_at": d["created_at"],
        }
        for d in documents
    ]

    ts_content = f"""// Fichier généré automatiquement depuis Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx
// Expositions: {len(expositions)} | Objets: {len(ts_exhibits)} | Documents: {len(ts_docs)} | Extraits RAG: {len(rag_excerpts)}

import type {{ Exhibit, MuseumDocument }} from "./types";

export interface CorpusExposition {{
  id: string;
  name: string;
  theme: string;
  type: string;
  description: string;
  period_covered: string;
}}

export interface CorpusRagExcerpt {{
  id: string;
  excel_object_id: string;
  excel_doc_id: string;
  info_type: string;
  content: string;
}}

export const CORPUS_EXPOSITIONS: CorpusExposition[] = {json.dumps(expositions, ensure_ascii=False, indent=2)};

export const CORPUS_EXHIBITS: Exhibit[] = {json.dumps(ts_exhibits, ensure_ascii=False, indent=2)};

export const CORPUS_DOCUMENTS: MuseumDocument[] = {json.dumps(ts_docs, ensure_ascii=False, indent=2)};

export const CORPUS_RAG_EXCERPTS: CorpusRagExcerpt[] = {json.dumps(rag_excerpts, ensure_ascii=False, indent=2)};
"""
    TS_OUT.write_text(ts_content, encoding="utf-8")
    print(
        f"Generated: {len(expositions)} expositions, {len(ts_exhibits)} exhibits, {len(ts_docs)} documents, {len(rag_excerpts)} rag_excerpts"
    )


if __name__ == "__main__":
    main()
