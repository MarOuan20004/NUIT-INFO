import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  CORPUS_DOCUMENTS,
  CORPUS_EXPOSITIONS,
  CORPUS_RAG_EXCERPTS,
  type CorpusExposition,
  type CorpusRagExcerpt,
} from "./corpus-v4";
import { SEED_EXHIBITS } from "./seed-data";
import { deterministicEmbedding768, generateEmbedding768 } from "./gemini";
import { withResolvedImage } from "./images";
import type { Exhibit, MuseumDocument } from "./types";

const CURATED_DOCUMENTS: MuseumDocument[] = [
  {
    id: "doc-manifeste-2026",
    title: "Manifeste curatorial — La traversée 2006–2046",
    category: "Archive Curatorial",
    year: 2026,
    source: "Comité de conservation — 20e Nuit de l'Info",
    content:
      "Ce musée rassemble les réussites avérées de l'Humanité depuis 2006 ainsi que les souvenirs rapportés d'une brève projection en 2046. Chaque archive distingue clairement les faits documentés (2006–2026) des visions prospectives (2027–2046).",
    added_by: "Administrateur",
    created_at: "2026-12-03T18:00:00.000Z",
  },
  {
    id: "doc-climat-2035",
    title: "Note de synthèse : Villes résilientes & matériaux vivants",
    category: "Climat & Énergie",
    year: 2035,
    source: "Rapport prospectif 2046",
    content:
      "L'association de sols urbains perméables, de bétons auto-cicatrisants au mycélium et de micro-turbines d'eau pluviale a réduit les îlots de chaleur de 4 à 6 °C tout en diminuant les coûts de maintenance des infrastructures.",
    added_by: "Administrateur",
    created_at: "2026-12-03T18:10:00.000Z",
  },
  {
    id: "doc-sante-2024",
    title: "Dossier scientifique : Du génome programmable à la biologie structurale",
    category: "Santé & Vivant",
    year: 2024,
    source: "Archives Nobel & EMBL-EBI",
    content:
      "Des cellules iPS (2006) à CRISPR-Cas9 (2012) puis AlphaFold (2020), la convergence entre biologie moléculaire et apprentissage profond a permis d'ouvrir gratuitement plus de 200 millions de structures protéiques aux chercheurs.",
    added_by: "Administrateur",
    created_at: "2026-12-03T18:20:00.000Z",
  },
];

const SEED_DOCUMENTS: MuseumDocument[] = [
  ...CURATED_DOCUMENTS,
  ...CORPUS_DOCUMENTS,
];

interface InMemoryStore {
  exhibits: Array<Exhibit & { embedding: number[] }>;
  documents: Array<MuseumDocument & { embedding: number[] }>;
  ragExcerpts: Array<CorpusRagExcerpt & { embedding: number[] }>;
  supabaseSeeded: boolean;
}

const globalForStore = globalThis as unknown as {
  __museeStoreV3?: InMemoryStore;
};

function getInMemoryStore(): InMemoryStore {
  if (!globalForStore.__museeStoreV3) {
    globalForStore.__museeStoreV3 = {
      exhibits: SEED_EXHIBITS.map((ex) => ({
        ...withResolvedImage(ex),
        created_at: ex.created_at ?? new Date().toISOString(),
        embedding: deterministicEmbedding768(
          `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`
        ),
      })),
      documents: SEED_DOCUMENTS.map((doc) => ({
        ...doc,
        embedding: deterministicEmbedding768(
          `${doc.title} ${doc.category} ${doc.source} ${doc.content}`
        ),
      })),
      ragExcerpts: CORPUS_RAG_EXCERPTS.map((rx) => ({
        ...rx,
        embedding: deterministicEmbedding768(
          `${rx.excel_object_id} ${rx.info_type} ${rx.content}`
        ),
      })),
      supabaseSeeded: false,
    };
  }
  return globalForStore.__museeStoreV3;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim())
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

const SELECT_WITH_IMAGE =
  "id, slug, title, year, era, hall, inventor, summary, details, source_url, image_url, impact_score, trust_status, created_at";
const SELECT_LEGACY =
  "id, slug, title, year, era, hall, inventor, summary, details, source_url, impact_score, trust_status, created_at";

const LEGACY_REMOVED_SLUGS = new Set([
  "alphafold-repliement-proteines-doublon",
]);

async function ensureSupabaseSeeded(supabase: SupabaseClient): Promise<void> {
  const mem = getInMemoryStore();
  if (mem.supabaseSeeded) return;

  const { data: existingRows, error } = await supabase
    .from("exhibits")
    .select("slug");

  if (error) {
    return;
  }

  const existingSlugs = new Set(
    (existingRows ?? []).map((r: { slug: string }) => r.slug)
  );
  const missingSeeds = SEED_EXHIBITS.filter(
    (ex) => !existingSlugs.has(ex.slug)
  );

  if (missingSeeds.length > 0) {
    const bulkMode = missingSeeds.length > 20;
    const rowsWithImage = await Promise.all(
      missingSeeds.map(async (ex) => {
        const text = `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`;
        const embedding = bulkMode
          ? deterministicEmbedding768(text)
          : (await generateEmbedding768(text)).embedding;
        return {
          slug: ex.slug,
          title: ex.title,
          year: ex.year,
          era: ex.era,
          hall: ex.hall,
          inventor: ex.inventor,
          summary: ex.summary,
          details: ex.details,
          source_url: ex.source_url ?? "",
          image_url: ex.image_url ?? "",
          impact_score: ex.impact_score,
          trust_status: ex.trust_status,
          embedding,
        };
      })
    );

    const { error: upsertErr } = await supabase
      .from("exhibits")
      .upsert(rowsWithImage, { onConflict: "slug" });

    if (upsertErr && /image_url/i.test(upsertErr.message)) {
      const legacyRows = rowsWithImage.map(({ image_url: _img, ...rest }) => {
        void _img;
        return rest;
      });
      await supabase.from("exhibits").upsert(legacyRows, { onConflict: "slug" });
    }
  }

  mem.supabaseSeeded = true;
}

export async function listExhibits(): Promise<{
  exhibits: Exhibit[];
  storageMode: "supabase" | "memory";
}> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);

    let { data, error } = await supabase
      .from("exhibits")
      .select(SELECT_WITH_IMAGE)
      .order("year", { ascending: true });

    if (error && /image_url/i.test(error.message)) {
      const retry = await supabase
        .from("exhibits")
        .select(SELECT_LEGACY)
        .order("year", { ascending: true });
      data = retry.data as typeof data;
      error = retry.error;
    }

    if (!error && data) {
      const cleaned = (data as Exhibit[])
        .filter((item) => !LEGACY_REMOVED_SLUGS.has(item.slug))
        .map((item) => withResolvedImage(item));
      return { exhibits: cleaned, storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  return {
    exhibits: mem.exhibits
      .map(({ embedding: _e, ...rest }) => {
        void _e;
        return withResolvedImage(rest);
      })
      .sort((a, b) => a.year - b.year),
    storageMode: "memory",
  };
}

export async function insertExhibit(
  input: Omit<Exhibit, "id" | "created_at">,
  embedding: number[]
): Promise<{ exhibit: Exhibit; storageMode: "supabase" | "memory" }> {
  const resolvedInput = withResolvedImage(input);
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);

    const payloadWithImage = {
      slug: resolvedInput.slug,
      title: resolvedInput.title,
      year: resolvedInput.year,
      era: resolvedInput.era,
      hall: resolvedInput.hall,
      inventor: resolvedInput.inventor,
      summary: resolvedInput.summary,
      details: resolvedInput.details,
      source_url: resolvedInput.source_url ?? "",
      image_url: resolvedInput.image_url ?? "",
      impact_score: resolvedInput.impact_score,
      trust_status: resolvedInput.trust_status,
      embedding,
    };

    let { data, error } = await supabase
      .from("exhibits")
      .insert(payloadWithImage)
      .select(SELECT_WITH_IMAGE)
      .single();

    if (error && /image_url/i.test(error.message)) {
      const { image_url: _img, ...legacyPayload } = payloadWithImage;
      void _img;
      const retry = await supabase
        .from("exhibits")
        .insert(legacyPayload)
        .select(SELECT_LEGACY)
        .single();
      data = retry.data as typeof data;
      error = retry.error;
    }

    if (!error && data) {
      return {
        exhibit: withResolvedImage(data as Exhibit),
        storageMode: "supabase",
      };
    }
  }

  const mem = getInMemoryStore();
  const created: Exhibit & { embedding: number[] } = {
    ...resolvedInput,
    id: `exh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    created_at: new Date().toISOString(),
    embedding,
  };
  mem.exhibits.push(created);
  const { embedding: _e, ...rest } = created;
  void _e;
  return { exhibit: withResolvedImage(rest), storageMode: "memory" };
}

export async function deleteExhibitById(id: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from("exhibits").delete().eq("id", id);
    if (!error) return true;
  }
  const mem = getInMemoryStore();
  const before = mem.exhibits.length;
  mem.exhibits = mem.exhibits.filter((e) => e.id !== id);
  return mem.exhibits.length < before;
}

export function getMemoryExhibitsWithVectors(): Array<
  Exhibit & { embedding: number[] }
> {
  return getInMemoryStore().exhibits;
}

/* ---------- Archives documentaires Admin (indexées dans le RAG) ---------- */

export async function listDocuments(): Promise<{
  documents: MuseumDocument[];
  storageMode: "supabase" | "memory";
}> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("museum_documents")
      .select("id, title, category, year, source, content, added_by, created_at")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return { documents: data as MuseumDocument[], storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  return {
    documents: mem.documents.map(({ embedding: _e, ...rest }) => {
      void _e;
      return rest;
    }),
    storageMode: "memory",
  };
}

export async function insertDocument(
  input: Omit<MuseumDocument, "id" | "created_at">,
  embedding: number[]
): Promise<{ document: MuseumDocument; storageMode: "supabase" | "memory" }> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("museum_documents")
      .insert({
        title: input.title,
        category: input.category,
        year: input.year,
        source: input.source,
        content: input.content,
        added_by: input.added_by,
        embedding,
      })
      .select("id, title, category, year, source, content, added_by, created_at")
      .single();

    if (!error && data) {
      return { document: data as MuseumDocument, storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  const created: MuseumDocument & { embedding: number[] } = {
    ...input,
    id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    created_at: new Date().toISOString(),
    embedding,
  };
  mem.documents.unshift(created);
  const { embedding: _e, ...rest } = created;
  void _e;
  return { document: rest, storageMode: "memory" };
}

export async function deleteDocumentById(id: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase
      .from("museum_documents")
      .delete()
      .eq("id", id);
    if (!error) return true;
  }
  const mem = getInMemoryStore();
  const before = mem.documents.length;
  mem.documents = mem.documents.filter((d) => d.id !== id);
  return mem.documents.length < before;
}

export function getMemoryDocumentsWithVectors(): Array<
  MuseumDocument & { embedding: number[] }
> {
  return getInMemoryStore().documents;
}

export function getMemoryRagExcerptsWithVectors(): Array<
  CorpusRagExcerpt & { embedding: number[] }
> {
  return getInMemoryStore().ragExcerpts;
}

export async function listExpositions(): Promise<CorpusExposition[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("expositions")
      .select("id, name, theme, type, description, period_covered")
      .order("id", { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      return data as CorpusExposition[];
    }
  }
  return CORPUS_EXPOSITIONS;
}
