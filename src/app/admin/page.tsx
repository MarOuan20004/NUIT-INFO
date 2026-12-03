"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import ExhibitImage from "@/components/ExhibitImage";
import type { Exhibit, MuseumDocument } from "@/lib/types";

const CATEGORIES = [
  "Archive Curatorial",
  "IA & Sciences",
  "Climat & Énergie",
  "Santé & Vivant",
  "Concours Lépine & Hasards Heureux",
  "Accessibilité & Lien Social",
];

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<"documents" | "exhibits">("documents");
  const [documents, setDocuments] = useState<MuseumDocument[]>([]);
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState("Archive Curatorial");
  const [docYear, setDocYear] = useState(2026);
  const [docSource, setDocSource] = useState("");
  const [docContent, setDocContent] = useState("");
  const [docSaving, setDocSaving] = useState(false);

  const [exTitle, setExTitle] = useState("");
  const [exYear, setExYear] = useState(2036);
  const [exHall, setExHall] = useState("IA & Sciences");
  const [exInventor, setExInventor] = useState("");
  const [exSummary, setExSummary] = useState("");
  const [exDetails, setExDetails] = useState("");
  const [exImageUrl, setExImageUrl] = useState("");
  const [exSaving, setExSaving] = useState(false);

  const loadAll = useCallback(async () => {
    const [dRes, eRes] = await Promise.all([
      fetch("/api/admin/documents").then((r) => r.json()),
      fetch("/api/exhibits").then((r) => r.json()),
    ]);
    setDocuments(dRes.documents ?? []);
    setExhibits(eRes.exhibits ?? []);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.sessionStorage.getItem("musee-admin-token");
      if (saved) setAdminToken(saved);
    }
    void loadAll();
  }, [loadAll]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setAuthError("Code administrateur invalide (code démo : MUSEE2026).");
        return;
      }
      setAdminToken(password.trim());
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("musee-admin-token", password.trim());
      }
      setPassword("");
    } finally {
      setAuthLoading(false);
    }
  }

  function handleLogout() {
    setAdminToken(null);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("musee-admin-token");
    }
  }

  async function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    if (!docTitle.trim()) {
      setDocTitle(file.name.replace(/\.[^.]+$/, ""));
    }
    if (!docSource.trim()) {
      setDocSource(`Import fichier (${file.name})`);
    }
    setDocContent(text.slice(0, 11500));
  }

  async function handleAddDocument(e: React.FormEvent) {
    e.preventDefault();
    if (!adminToken) return;
    setDocSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/documents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": adminToken,
        },
        body: JSON.stringify({
          title: docTitle,
          category: docCategory,
          year: Number(docYear),
          source: docSource,
          content: docContent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Erreur : ${data.error ?? "Impossible d'ajouter le document"}`);
        return;
      }
      setDocTitle("");
      setDocSource("");
      setDocContent("");
      setFeedback(
        `Document « ${data.document.title} » enregistré et vectorisé dans le RAG (${data.storageMode}).`
      );
      await loadAll();
    } finally {
      setDocSaving(false);
    }
  }

  async function handleDeleteDocument(id: string) {
    if (!adminToken) return;
    await fetch(`/api/admin/documents?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-password": adminToken },
    });
    await loadAll();
  }

  async function handleAddExhibit(e: React.FormEvent) {
    e.preventDefault();
    if (!adminToken) return;
    setExSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/exhibits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": adminToken,
        },
        body: JSON.stringify({
          title: exTitle,
          year: Number(exYear),
          hall: exHall,
          inventor: exInventor,
          summary: exSummary,
          details: exDetails,
          image_url: exImageUrl.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Erreur : ${data.error ?? "Impossible de créer l'œuvre"}`);
        return;
      }
      setExTitle("");
      setExInventor("");
      setExSummary("");
      setExDetails("");
      setExImageUrl("");
      setFeedback(
        `Œuvre « ${data.exhibit.title} » (${data.exhibit.year}) publiée au Musée et indexée dans le RAG.`
      );
      await loadAll();
    } finally {
      setExSaving(false);
    }
  }

  async function handleDeleteExhibit(id: string) {
    if (!adminToken) return;
    await fetch(`/api/admin/exhibits?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-password": adminToken },
    });
    await loadAll();
  }

  if (!adminToken) {
    return (
      <div className="mx-auto my-12 max-w-md border border-[#E5E5E5] bg-[#F6F6F6] p-8 md:p-10 space-y-6">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center bg-black text-white">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-louvre-label pt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
            Espace Administrateur · Conservation
          </p>
          <h1 className="font-louvre-serif text-3xl text-black">
            Gestion des Documents &amp; Œuvres
          </h1>
          <p className="text-xs leading-relaxed text-[#5A5A5A]">
            Connectez-vous pour importer des archives documentaires dans le RAG
            ou administrer le catalogue photographique du Musée.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="block font-louvre-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#333333]">
            Code d&apos;accès conservateur
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez le code…"
              className="mt-2 w-full border border-[#C6C6C6] bg-white px-4 py-3 text-sm font-sans normal-case tracking-normal text-black focus:border-black focus:outline-none"
            />
          </label>
          {authError && (
            <p className="text-xs font-medium text-[#9B2226]">{authError}</p>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="font-louvre-label w-full rounded-full bg-black py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#007A7C] disabled:opacity-50"
          >
            {authLoading ? "Vérification…" : "Accéder à la console Admin"}
          </button>
        </form>

        <p className="border-t border-[#E5E5E5] pt-4 text-center text-[11px] text-[#5A5A5A]">
          Code par défaut (démo jury) :{" "}
          <code className="font-mono font-bold text-black">MUSEE2026</code>
          <span className="block text-[10px] text-[#707070] mt-0.5">
            Personnalisable via ADMIN_PASSWORD sur Vercel
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-center justify-between gap-4 bg-black p-7 text-white">
        <div>
          <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFDB7D]">
            Console Administrateur active
          </p>
          <h1 className="font-louvre-serif mt-1 text-3xl text-white md:text-4xl">
            Enrichissement du Musée &amp; Corpus RAG
          </h1>
          <p className="mt-1 text-xs text-[#C6C6C6]">
            {documents.length} archive(s) documentaire(s) · {exhibits.length}{" "}
            œuvre(s) photographiée(s)
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="font-louvre-label inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-black"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Déconnexion
        </button>
      </section>

      {feedback && (
        <div className="flex items-center gap-2 border-l-2 border-[#007A7C] bg-[#F6F6F6] px-4 py-3 text-xs font-medium text-black">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#007A7C]" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-3 border-b border-[#E5E5E5] pb-4">
        <button
          type="button"
          onClick={() => setTab("documents")}
          className={`font-louvre-label inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
            tab === "documents"
              ? "bg-black text-white"
              : "border border-[#C6C6C6] bg-white text-[#333333] hover:border-black"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          Documents RAG ({documents.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("exhibits")}
          className={`font-louvre-label inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
            tab === "exhibits"
              ? "bg-[#007A7C] text-white"
              : "border border-[#C6C6C6] bg-white text-[#333333] hover:border-black"
          }`}
        >
          <ImageIcon className="h-3.5 w-3.5" />
          Œuvres &amp; Photos ({exhibits.length})
        </button>
      </div>

      {tab === "documents" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddDocument}
            className="lg:col-span-6 border border-[#E5E5E5] bg-[#F6F6F6] p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-louvre-serif text-2xl text-black">
                Ajouter un document au RAG
              </h2>
              <label className="font-louvre-label inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-black hover:bg-black hover:text-white">
                <Upload className="h-3.5 w-3.5" />
                Importer (.txt / .md / .json)
                <input
                  type="file"
                  accept=".txt,.md,.json,.csv"
                  onChange={handleFileImport}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="Titre du document d'archive"
                className="sm:col-span-2 border border-[#C6C6C6] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              />
              <input
                required
                type="number"
                min={2006}
                max={2046}
                value={docYear}
                onChange={(e) => setDocYear(Number(e.target.value))}
                className="border border-[#C6C6C6] bg-white px-3.5 py-2.5 font-mono text-sm text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value)}
                className="border border-[#C6C6C6] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                required
                value={docSource}
                onChange={(e) => setDocSource(e.target.value)}
                placeholder="Source / auteur (ex. Rapport GIEC 2032)"
                className="border border-[#C6C6C6] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              />
            </div>

            <textarea
              required
              rows={6}
              value={docContent}
              onChange={(e) => setDocContent(e.target.value)}
              placeholder="Collez le contenu du document ou importez un fichier .txt/.md ci-dessus. Il sera immédiatement vectorisé et exploité par le RAG…"
              className="w-full border border-[#C6C6C6] bg-white p-3.5 text-sm text-black focus:border-black focus:outline-none"
            />

            <button
              type="submit"
              disabled={docSaving}
              className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-[#007A7C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#005F61] disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              {docSaving ? "Vectorisation RAG…" : "Indexer le document dans le RAG"}
            </button>
          </form>

          <div className="lg:col-span-6 border border-[#E5E5E5] bg-white p-6 space-y-4">
            <h2 className="font-louvre-serif text-2xl text-black">
              Archives documentaires indexées
            </h2>
            <div className="divide-y divide-[#E5E5E5] max-h-[500px] overflow-y-auto pr-1">
              {documents.map((doc) => (
                <div key={doc.id} className="py-4 first:pt-0 space-y-1.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#007A7C]">
                        {doc.year} · {doc.category}
                      </span>
                      <h3 className="font-louvre-serif mt-0.5 text-lg text-black">
                        {doc.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteDocument(doc.id)}
                      aria-label="Supprimer ce document"
                      className="text-[#707070] hover:text-[#9B2226]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#707070]">
                    Source : {doc.source}
                  </p>
                  <p className="line-clamp-3 font-light leading-relaxed text-[#333333]">
                    {doc.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "exhibits" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddExhibit}
            className="lg:col-span-5 border border-[#E5E5E5] bg-[#F6F6F6] p-6 space-y-3.5"
          >
            <h2 className="font-louvre-serif text-2xl text-black">
              Publier une nouvelle œuvre
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                value={exTitle}
                onChange={(e) => setExTitle(e.target.value)}
                placeholder="Titre de l'œuvre"
                className="sm:col-span-2 border border-[#C6C6C6] bg-white px-3 py-2 text-sm text-black"
              />
              <input
                required
                type="number"
                min={2006}
                max={2046}
                value={exYear}
                onChange={(e) => setExYear(Number(e.target.value))}
                className="border border-[#C6C6C6] bg-white px-3 py-2 font-mono text-sm text-black"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={exHall}
                onChange={(e) => setExHall(e.target.value)}
                className="border border-[#C6C6C6] bg-white px-3 py-2 text-sm text-black"
              >
                {CATEGORIES.filter((c) => c !== "Archive Curatorial").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                required
                value={exInventor}
                onChange={(e) => setExInventor(e.target.value)}
                placeholder="Inventeur / collectif"
                className="border border-[#C6C6C6] bg-white px-3 py-2 text-sm text-black"
              />
            </div>
            <input
              required
              value={exSummary}
              onChange={(e) => setExSummary(e.target.value)}
              placeholder="Résumé court (1-2 phrases)"
              className="w-full border border-[#C6C6C6] bg-white px-3 py-2 text-sm text-black"
            />
            <textarea
              required
              rows={3}
              value={exDetails}
              onChange={(e) => setExDetails(e.target.value)}
              placeholder="Notice détaillée de l'exposition…"
              className="w-full border border-[#C6C6C6] bg-white p-3 text-sm text-black"
            />
            <input
              value={exImageUrl}
              onChange={(e) => setExImageUrl(e.target.value)}
              placeholder="URL photo (https://... ou /images/exhibits/...)"
              className="w-full border border-[#C6C6C6] bg-white px-3 py-2 text-sm text-black"
            />
            <button
              type="submit"
              disabled={exSaving}
              className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#007A7C] disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              {exSaving ? "Publication…" : "Publier & vectoriser"}
            </button>
          </form>

          <div className="lg:col-span-7 border border-[#E5E5E5] bg-white p-6 space-y-4">
            <h2 className="font-louvre-serif text-2xl text-black">
              Catalogue exposé ({exhibits.length} œuvres)
            </h2>
            <div className="divide-y divide-[#E5E5E5] max-h-[520px] overflow-y-auto pr-1">
              {exhibits.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center gap-4 py-3 first:pt-0"
                >
                  <div className="w-20 shrink-0">
                    <ExhibitImage exhibit={ex} aspectClassName="aspect-[16/10]" />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#007A7C]">
                      {ex.year} · {ex.hall}
                    </p>
                    <p className="font-louvre-serif truncate text-base text-black">
                      {ex.title}
                    </p>
                    <p className="truncate text-[#707070]">{ex.inventor}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteExhibit(ex.id)}
                    aria-label="Supprimer cette œuvre"
                    className="p-1.5 text-[#707070] hover:text-[#9B2226]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
