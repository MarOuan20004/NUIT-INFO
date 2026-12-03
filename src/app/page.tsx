"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileSearch,
  PlusCircle,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { Exhibit } from "@/lib/types";

const HALLS = [
  "Toutes les salles",
  "IA & Sciences",
  "Climat & Énergie",
  "Santé & Vivant",
  "Concours Lépine & Hasards Heureux",
  "Accessibilité & Lien Social",
];

export default function HomePage() {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [storageMode, setStorageMode] = useState<string>("loading");
  const [selectedHall, setSelectedHall] = useState("Toutes les salles");
  const [eraFilter, setEraFilter] = useState<"all" | "2006-2026" | "2027-2046">(
    "all"
  );
  const [ragQuestion, setRagQuestion] = useState("");
  const [ragAnswer, setRagAnswer] = useState<string | null>(null);
  const [ragSources, setRagSources] = useState<Exhibit[]>([]);
  const [ragBackend, setRagBackend] = useState<string | null>(null);
  const [ragLoading, setRagLoading] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newYear, setNewYear] = useState(2036);
  const [newHall, setNewHall] = useState("IA & Sciences");
  const [newInventor, setNewInventor] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newDetails, setNewDetails] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  async function loadCatalog(q?: string) {
    const url = q
      ? `/api/exhibits?q=${encodeURIComponent(q)}`
      : "/api/exhibits";
    const res = await fetch(url);
    const data = await res.json();
    setExhibits(data.exhibits ?? []);
    if (data.storageMode) setStorageMode(data.storageMode);
    if (data.ragBackend) setRagBackend(data.ragBackend);
  }

  useEffect(() => {
    void loadCatalog();
  }, []);

  async function handleAskRag(e: React.FormEvent) {
    e.preventDefault();
    if (!ragQuestion.trim()) return;
    setRagLoading(true);
    setRagAnswer(null);
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: ragQuestion }),
      });
      const data = await res.json();
      setRagAnswer(data.answer ?? "Aucune réponse générée.");
      setRagSources(data.sources ?? []);
      setRagBackend(data.backend ?? null);
    } finally {
      setRagLoading(false);
    }
  }

  async function handleCreateExhibit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch("/api/exhibits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          year: Number(newYear),
          hall: newHall,
          inventor: newInventor,
          summary: newSummary,
          details: newDetails,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setSaveMsg(`Erreur : ${err.error ?? "Vérifiez les champs"}`);
        return;
      }
      setSaveMsg("Œuvre ajoutée en base et indexée dans le RAG !");
      setNewTitle("");
      setNewInventor("");
      setNewSummary("");
      setNewDetails("");
      setShowAddForm(false);
      await loadCatalog();
    } finally {
      setSaving(false);
    }
  }

  const displayedExhibits = exhibits.filter((ex) => {
    if (selectedHall !== "Toutes les salles" && ex.hall !== selectedHall)
      return false;
    if (eraFilter !== "all" && ex.era !== eraFilter) return false;
    return true;
  });

  const naiveMean =
    exhibits.length > 0
      ? (
          exhibits.reduce((acc, e) => acc + (e.impact_score ?? 0), 0) /
          exhibits.length
        ).toFixed(1)
      : "—";

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#102042] via-[#0d1a35] to-[#0b1326] p-6 md:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-400/30">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sujet 1 · 20e Nuit de l&apos;Info (2006–2046)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3 py-1 text-xs text-slate-300 border border-slate-700">
            <Database className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            Stockage :{" "}
            {storageMode === "supabase"
              ? "Supabase PostgreSQL + pgvector"
              : "Mode Mémoire Local (prêt pour Supabase)"}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Le Musée des Réussites de l&apos;Humanité{" "}
          <span className="text-amber-300">(2006–2046)</span>
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
          Projetés en 2046 par une obscure IA, nous avons découvert comment
          l&apos;Humanité a su rebondir grâce à la science, aux concours Lépine
          et aux hasards heureux. Avant que nos souvenirs ne s&apos;effacent,
          explorez les salles thématiques, interrogez le{" "}
          <strong className="text-white">RAG vectoriel</strong>, auditez nos
          chiffres (<strong className="text-white">Data Detective</strong>) ou
          démasquez les hallucinations au{" "}
          <strong className="text-white">Casino All-In</strong>.
        </p>

        {/* Indicateur phare + lien Data Detective */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-400/30 bg-slate-950/60 p-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">
              Indice global affiché du Musée
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {exhibits.length} œuvres exposées · Impact moyen affiché :{" "}
              <span className="text-amber-300">{naiveMean} / 100</span>
            </p>
          </div>
          <Link
            href="/data-detective"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            <FileSearch className="h-4 w-4" aria-hidden="true" />
            Peut-on faire confiance à ce chiffre ? (Data Detective)
          </Link>
        </div>
      </section>

      {/* Guide Conservateur RAG */}
      <section className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Search className="h-5 w-5 text-amber-300" aria-hidden="true" />
            Guide Conservateur RAG (Recherche sémantique &amp; Questions)
          </h2>
          {ragBackend && (
            <span className="text-xs text-slate-400">
              Moteur : <code>{ragBackend}</code>
            </span>
          )}
        </div>

        <form onSubmit={handleAskRag} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="rag-question" className="sr-only">
            Posez une question au catalogue du musée
          </label>
          <input
            id="rag-question"
            type="text"
            value={ragQuestion}
            onChange={(e) => setRagQuestion(e.target.value)}
            placeholder="Ex : Quelles innovations écologiques existent entre 2020 et 2046 ?"
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={ragLoading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-50"
          >
            <Wand2 className="h-4 w-4" aria-hidden="true" />
            {ragLoading ? "Recherche RAG..." : "Interroger le RAG"}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "Comment protéger les océans et le climat ?",
            "Quelles avancées en biologie et protéines ?",
            "Comment l'IA tourne-t-elle sans serveur ?",
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setRagQuestion(preset)}
              className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-xs text-slate-300 hover:border-amber-400/60 hover:text-amber-200"
            >
              {preset}
            </button>
          ))}
        </div>

        {ragAnswer && (
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-slate-950/90 p-4 space-y-3">
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-100">
              {ragAnswer}
            </p>
            {ragSources.length > 0 && (
              <div className="border-t border-slate-800 pt-2">
                <p className="text-xs font-semibold text-amber-300">
                  Sources récupérées par similarité vectorielle :
                </p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {ragSources.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-md bg-slate-900 px-2.5 py-1 text-xs text-slate-300 border border-slate-700"
                    >
                      {s.title} ({s.year})
                      {typeof s.similarity === "number"
                        ? ` · ${Math.round(s.similarity * 100)}%`
                        : ""}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Catalogue & Ajout dynamique */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white">
            Salles thématiques &amp; Archives (2006–2046)
          </h2>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400/20"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            {showAddForm
              ? "Fermer le formulaire"
              : "Exposer un nouveau souvenir (BDD + RAG)"}
          </button>
        </div>

        {saveMsg && (
          <p className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
            {saveMsg}
          </p>
        )}

        {showAddForm && (
          <form
            onSubmit={handleCreateExhibit}
            className="rounded-2xl border border-amber-400/40 bg-slate-900 p-5 space-y-4"
          >
            <h3 className="text-sm font-bold text-amber-300">
              Ajouter une invention directement dans le catalogue &amp; l&apos;index RAG
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Titre de l'invention"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
              <input
                required
                type="number"
                min={2006}
                max={2046}
                value={newYear}
                onChange={(e) => setNewYear(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
              <select
                value={newHall}
                onChange={(e) => setNewHall(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {HALLS.filter((h) => h !== "Toutes les salles").map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <input
              required
              value={newInventor}
              onChange={(e) => setNewInventor(e.target.value)}
              placeholder="Inventeur / collectif porteur"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              required
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Résumé court (10 à 400 caractères)"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <textarea
              required
              rows={3}
              value={newDetails}
              onChange={(e) => setNewDetails(e.target.value)}
              placeholder="Notice détaillée de l'invention ou souvenir de 2046..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-amber-400 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
            >
              {saving ? "Vectorisation & sauvegarde..." : "Enregistrer et vectoriser"}
            </button>
          </form>
        )}

        {/* Filtres */}
        <div className="flex flex-wrap items-center gap-2">
          {HALLS.map((hall) => (
            <button
              key={hall}
              type="button"
              onClick={() => setSelectedHall(hall)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedHall === hall
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800"
              }`}
            >
              {hall}
            </button>
          ))}
          <div className="ml-auto flex gap-1.5">
            {(["all", "2006-2026", "2027-2046"] as const).map((era) => (
              <button
                key={era}
                type="button"
                onClick={() => setEraFilter(era)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  eraFilter === era
                    ? "bg-sky-400 text-slate-950"
                    : "bg-slate-900 text-slate-300 border border-slate-700"
                }`}
              >
                {era === "all" ? "2006–2046" : era}
              </button>
            ))}
          </div>
        </div>

        {/* Grille d'œuvres */}
        <div className="grid gap-4 md:grid-cols-2">
          {displayedExhibits.map((ex) => (
            <article
              key={ex.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-5 shadow transition hover:border-amber-400/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 font-bold text-amber-300">
                    {ex.year} · {ex.hall}
                  </span>
                  {ex.trust_status === "verified" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Vérifié
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      Souvenir 2046 (à confirmer)
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-base font-bold text-white">
                  {ex.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">Par {ex.inventor}</p>
                <p className="mt-2 text-sm text-slate-200">{ex.summary}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {ex.details}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
                <span>
                  Impact :{" "}
                  <strong className="text-slate-200">
                    {ex.impact_score !== null ? `${ex.impact_score}/100` : "Non évalué (NULL)"}
                  </strong>
                </span>
                {ex.is_duplicate_anomaly && (
                  <Link
                    href="/data-detective"
                    className="text-rose-300 underline hover:text-rose-200"
                  >
                    Anomalie détectable →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
