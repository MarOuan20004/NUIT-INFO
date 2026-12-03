"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Download,
  Send,
  Upload,
} from "lucide-react";
import type { DocAgentResult } from "@/lib/types";

const SAMPLE_DRAFT = `titre: Batteries sodium-ion sans lithium
annee: 2025
Des chercheurs ont reussi a produire des bateries stationaires a base de sel marin et de carbone dur pour stoker lenergie solaire des quartiers sans dependre du lithium ni du cobalt. Mais on sait pas exactement combien ca coute ni qui la fabrique en 2055.`;

export default function DocAgentPage() {
  const [text, setText] = useState(SAMPLE_DRAFT);
  const [instruction, setInstruction] = useState(
    "Corriger les fautes, structurer pour le Musée 2006–2046 et signaler les incohérences ou données manquantes."
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DocAgentResult | null>(null);
  const [publishMsg, setPublishMsg] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await file.text();
    setText(content.slice(0, 7500));
  }

  async function handleRun(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setPublishMsg(null);
    try {
      const res = await fetch("/api/docagent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, instruction }),
      });
      const data = (await res.json()) as DocAgentResult;
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  function downloadExport(format: "md" | "json") {
    if (!result) return;
    const content =
      format === "md"
        ? result.structuredSynthesisMarkdown
        : JSON.stringify(result.proposedExhibit, null, 2);
    const blob = new Blob([content], {
      type: format === "md" ? "text/markdown" : "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fiche-musee.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handlePublishToMuseum() {
    if (!result) return;
    setPublishing(true);
    setPublishMsg(null);
    try {
      const res = await fetch("/api/exhibits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.proposedExhibit),
      });
      if (!res.ok) {
        setPublishMsg("Erreur lors de la publication.");
        return;
      }
      setPublishMsg(
        "Modifications validées : fiche enregistrée en BDD et indexée dans le RAG du Musée !"
      );
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-sky-400/30 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
            <Bot className="h-6 w-6 text-sky-400" aria-hidden="true" />
            DocAgent : Atelier Multi-Agents de Restauration des Souvenirs
          </h1>
          <span className="rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300">
            Défi Quicky Prime · Multi-Agents + RAG
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Importez un brouillon ou soumettez un souvenir fragmentaire de
          2006–2046. Quatre agents spécialisés (Analyseur, Chercheur RAG,
          Vérificateur, Rédacteur) détectent les incohérences, proposent un diff
          avant validation et exportent une fiche prête pour le musée.
        </p>
      </section>

      <form
        onSubmit={handleRun}
        className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="docagent-text"
            className="text-sm font-bold text-white"
          >
            Texte source ou document importé
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Importer (.txt / .md)
            <input
              type="file"
              accept=".txt,.md,.csv,.json"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
        </div>

        <textarea
          id="docagent-text"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-sky-400 focus:outline-none"
        />

        <div>
          <label
            htmlFor="docagent-inst"
            className="block text-xs font-semibold text-slate-300"
          >
            Instruction en langage naturel
          </label>
          <input
            id="docagent-inst"
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300 disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {loading ? "Orchestration des 4 agents..." : "Lancer les 4 Agents"}
        </button>
      </form>

      {result && (
        <div className="space-y-6">
          {/* Trace Multi-Agents */}
          <section className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6">
            <h2 className="text-lg font-bold text-white">
              Pipeline Multi-Agents ({result.usedGemini ? "Gemini + RAG" : "Mode Hybride Local + RAG"})
            </h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {result.steps.map((st) => (
                <div
                  key={st.agent}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sky-300">{st.agent}</span>
                    <span className="text-slate-500">{st.durationMs} ms</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-400">{st.role}</p>
                  <p className="mt-2 text-slate-200">{st.output}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Incohérences & manques */}
          <section className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Informations manquantes ou incohérences détectées
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-200">
              {result.missingOrContradictions.length > 0 ? (
                result.missingOrContradictions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))
              ) : (
                <li>Aucune anomalie majeure détectée.</li>
              )}
            </ul>
          </section>

          {/* Visualisation des modifications avant validation */}
          <section className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4">
            <h2 className="text-lg font-bold text-white">
              Prévisualisation des modifications (Avant → Après)
            </h2>
            <div className="space-y-3">
              {result.diffs.map((d) => (
                <div
                  key={d.field}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs"
                >
                  <p className="font-bold text-slate-200">{d.field}</p>
                  <div className="mt-2 grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3 text-slate-300">
                      <span className="block text-[10px] font-bold uppercase text-rose-300">
                        Avant
                      </span>
                      <p className="mt-1 whitespace-pre-wrap">{d.before}</p>
                    </div>
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-slate-100">
                      <span className="block text-[10px] font-bold uppercase text-emerald-300">
                        Proposition DocAgent
                      </span>
                      <p className="mt-1 whitespace-pre-wrap">{d.after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublishToMuseum()}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {publishing
                  ? "Publication en cours..."
                  : "Valider et publier dans le Musée (BDD + RAG)"}
              </button>
              <button
                type="button"
                onClick={() => downloadExport("md")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Exporter synthèse (.md)
              </button>
              <button
                type="button"
                onClick={() => downloadExport("json")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Exporter fiche (.json)
              </button>
            </div>
            {publishMsg && (
              <p className="text-xs font-semibold text-emerald-300">
                {publishMsg}
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
