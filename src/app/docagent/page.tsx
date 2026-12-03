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
      <section className="bg-black p-8 md:p-10 text-white space-y-3">
        <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFDB7D]">
          Défi Quicky Prime · Architecture Multi-Agents &amp; RAG
        </p>
        <h1 className="font-louvre-serif text-4xl font-normal text-white md:text-5xl">
          DocAgent — Restauration des archives
        </h1>
        <p className="max-w-2xl text-sm font-light leading-relaxed text-[#C6C6C6]">
          Importez un document ou collez des notes brutes (2006–2046). Quatre
          agents spécialisés (Analyseur, Chercheur RAG, Vérificateur, Rédacteur)
          corrigent, structurent la notice et présentent un diff avant
          validation.
        </p>
      </section>

      <form
        onSubmit={handleRun}
        className="border border-[#E5E5E5] bg-[#F6F6F6] p-6 md:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="docagent-text"
            className="font-louvre-serif text-2xl text-black"
          >
            Manuscrit ou souvenir brut
          </label>
          <label className="font-louvre-label inline-flex cursor-pointer items-center gap-2 rounded-full border border-black bg-white px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black hover:bg-black hover:text-white">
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
          className="w-full border border-[#C6C6C6] bg-white p-4 text-sm leading-relaxed text-black focus:border-black focus:outline-none"
        />

        <div>
          <label
            htmlFor="docagent-inst"
            className="block font-louvre-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]"
          >
            Consigne en langage naturel
          </label>
          <input
            id="docagent-inst"
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            className="mt-2 w-full border border-[#C6C6C6] bg-white px-4 py-2.5 text-sm text-black focus:border-black focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#007A7C] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {loading ? "Orchestration des 4 agents…" : "Lancer les 4 Agents"}
        </button>
      </form>

      {result && (
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E5E5] pb-3">
              <h2 className="font-louvre-serif text-3xl text-black">
                Exécution du pipeline multi-agents
              </h2>
              <span className="font-louvre-label text-[11px] uppercase tracking-[0.14em] text-[#007A7C]">
                {result.usedGemini
                  ? "Gemini + RAG vectoriel"
                  : "Mode hybride local + RAG"}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {result.steps.map((st) => (
                <div
                  key={st.agent}
                  className="border border-[#E5E5E5] bg-white p-5 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-louvre-label font-semibold uppercase tracking-[0.12em] text-[#007A7C]">
                      {st.agent}
                    </span>
                    <span className="font-mono text-[11px] text-[#707070]">
                      {st.durationMs} ms
                    </span>
                  </div>
                  <p className="text-[11px] text-[#707070]">{st.role}</p>
                  <p className="pt-1 text-xs leading-relaxed text-[#333333]">
                    {st.output}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-l-2 border-[#C5A059] bg-[#F6F6F6] p-5 space-y-2">
            <h2 className="font-louvre-label flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1A1A]">
              <AlertTriangle className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
              Incohérences ou informations manquantes
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[#333333]">
              {result.missingOrContradictions.length > 0 ? (
                result.missingOrContradictions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))
              ) : (
                <li>Aucune anomalie structurelle détectée.</li>
              )}
            </ul>
          </section>

          <section className="border border-[#E5E5E5] bg-white p-6 md:p-8 space-y-6">
            <h2 className="font-louvre-serif text-3xl text-black">
              Prévisualisation des modifications (Avant → Après)
            </h2>

            <div className="space-y-4">
              {result.diffs.map((d) => (
                <div
                  key={d.field}
                  className="border border-[#E5E5E5] bg-[#F6F6F6] p-4 space-y-2.5"
                >
                  <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
                    {d.field}
                  </p>
                  <div className="grid gap-3 md:grid-cols-2 text-xs">
                    <div className="border border-[#E5D5D5] bg-white p-3.5 text-[#5A5A5A]">
                      <span className="font-louvre-label block text-[10px] font-semibold uppercase tracking-wider text-[#9B2226]">
                        Texte initial
                      </span>
                      <p className="mt-1.5 whitespace-pre-wrap leading-relaxed">
                        {d.before}
                      </p>
                    </div>
                    <div className="border border-[#CBE2E2] bg-white p-3.5 text-[#1A1A1A]">
                      <span className="font-louvre-label block text-[10px] font-semibold uppercase tracking-wider text-[#007A7C]">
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

            <div className="flex flex-wrap items-center gap-3 border-t border-[#E5E5E5] pt-5">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublishToMuseum()}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-[#007A7C] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#005F61] disabled:opacity-50"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {publishing
                  ? "Publication…"
                  : "Valider et publier au Musée (BDD + RAG)"}
              </button>
              <button
                type="button"
                onClick={() => downloadExport("md")}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-black bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black hover:bg-black hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Exporter (.md)
              </button>
              <button
                type="button"
                onClick={() => downloadExport("json")}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-[#C6C6C6] bg-[#F6F6F6] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black hover:border-black"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Exporter (.json)
              </button>
            </div>
            {publishMsg && (
              <p className="text-xs font-medium text-[#007A7C]">{publishMsg}</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
