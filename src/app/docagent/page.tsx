"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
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
        "Modifications validées : la fiche a été enregistrée en base et indexée dans le RAG du Musée."
      );
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="space-y-10">
      {/* En-tête éditorial */}
      <section className="border-b border-[#E3DDD2] pb-8 space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1B3B6F]">
          Défi Quicky Prime · Architecture Multi-Agents &amp; RAG
        </p>
        <h1 className="font-serif text-3xl font-normal tracking-tight text-[#141413] md:text-4xl">
          DocAgent — Atelier de restauration des archives
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5C5952]">
          Importez un document ou collez des notes brutes de 2006–2046. Quatre
          agents spécialisés (Analyseur, Chercheur RAG, Vérificateur, Rédacteur)
          structurent la notice, signalent les contradictions et présentent un
          diff avant validation.
        </p>
      </section>

      {/* Formulaire source */}
      <form
        onSubmit={handleRun}
        className="border border-[#E3DDD2] bg-white p-6 md:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="docagent-text"
            className="font-serif text-lg text-[#141413]"
          >
            Manuscrit ou souvenir brut
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 border border-[#D4CEC2] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F]">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Importer un fichier (.txt / .md)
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
          className="w-full border border-[#D4CEC2] bg-[#FAF8F4] p-4 text-sm leading-relaxed text-[#141413] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
        />

        <div>
          <label
            htmlFor="docagent-inst"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#5C5952]"
          >
            Consigne en langage naturel
          </label>
          <input
            id="docagent-inst"
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            className="mt-2 w-full border border-[#D4CEC2] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#1B3B6F] px-6 py-3 text-xs font-medium tracking-wide text-white transition hover:bg-[#132C54] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {loading
            ? "Orchestration des 4 agents…"
            : "Lancer le pipeline multi-agents"}
        </button>
      </form>

      {result && (
        <div className="space-y-8">
          {/* Trace des 4 agents */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl text-[#141413]">
                Exécution du pipeline multi-agents
              </h2>
              <span className="text-xs text-[#5C5952]">
                {result.usedGemini
                  ? "Gemini + RAG vectoriel"
                  : "Mode hybride local + RAG"}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {result.steps.map((st) => (
                <div
                  key={st.agent}
                  className="border border-[#E3DDD2] bg-white p-5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1B3B6F]">
                      {st.agent}
                    </span>
                    <span className="font-mono text-[11px] text-[#8C877D]">
                      {st.durationMs} ms
                    </span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#5C5952]">
                    {st.role}
                  </p>
                  <p className="pt-1 text-xs leading-relaxed text-[#2C2B28]">
                    {st.output}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Points de vigilance */}
          <section className="border-l-2 border-[#9A6700] bg-[#FBF7EE] p-5 space-y-2">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6700]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Incohérences ou informations manquantes
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[#2C2B28]">
              {result.missingOrContradictions.length > 0 ? (
                result.missingOrContradictions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))
              ) : (
                <li>Aucune anomalie structurelle détectée.</li>
              )}
            </ul>
          </section>

          {/* Diff Avant / Après avant validation */}
          <section className="border border-[#E3DDD2] bg-white p-6 md:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#141413]">
              Prévisualisation des modifications avant validation
            </h2>

            <div className="space-y-4">
              {result.diffs.map((d) => (
                <div
                  key={d.field}
                  className="border border-[#E3DDD2] bg-[#FAF8F4] p-4 space-y-2.5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    {d.field}
                  </p>
                  <div className="grid gap-3 md:grid-cols-2 text-xs">
                    <div className="border border-[#E8D5D5] bg-[#FDF8F8] p-3.5 text-[#5C5952]">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#9B2226]">
                        Texte initial
                      </span>
                      <p className="mt-1.5 whitespace-pre-wrap leading-relaxed">
                        {d.before}
                      </p>
                    </div>
                    <div className="border border-[#CDE2D5] bg-[#F5FBF7] p-3.5 text-[#141413]">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#2D6A4F]">
                        Proposition DocAgent
                      </span>
                      <p className="mt-1.5 whitespace-pre-wrap leading-relaxed">
                        {d.after}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions validation & export */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#E3DDD2] pt-5">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublishToMuseum()}
                className="inline-flex items-center gap-2 bg-[#2D6A4F] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#23543E] disabled:opacity-50"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {publishing
                  ? "Publication…"
                  : "Valider et publier au Musée (BDD + RAG)"}
              </button>
              <button
                type="button"
                onClick={() => downloadExport("md")}
                className="inline-flex items-center gap-2 border border-[#D4CEC2] bg-white px-4 py-2.5 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Exporter synthèse (.md)
              </button>
              <button
                type="button"
                onClick={() => downloadExport("json")}
                className="inline-flex items-center gap-2 border border-[#D4CEC2] bg-white px-4 py-2.5 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Exporter fiche (.json)
              </button>
            </div>

            {publishMsg && (
              <p className="text-xs font-medium text-[#2D6A4F]">{publishMsg}</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
