"use client";

import { useState } from "react";
import { HelpCircle, Scale } from "lucide-react";
import { INFO_INTOX_EXAMPLES } from "@/lib/info-intox";
import type { InfoIntoxResult } from "@/lib/types";

export default function InfoIntoxPage() {
  const [text, setText] = useState(INFO_INTOX_EXAMPLES[0].text);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InfoIntoxResult | null>(null);

  async function runAnalysis(targetText = text) {
    setLoading(true);
    try {
      const res = await fetch("/api/info-intox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: targetText }),
      });
      const data = (await res.json()) as InfoIntoxResult;
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <section className="bg-black p-8 md:p-10 text-white space-y-3">
        <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFDB7D]">
          Défi A2TS · Mathématiques, IA &amp; Esprit Critique
        </p>
        <h1 className="font-louvre-serif text-4xl font-normal text-white md:text-5xl">
          Info ou Intox ? Authentification des archives
        </h1>
        <p className="max-w-2xl text-sm font-light leading-relaxed text-[#C6C6C6]">
          Collez un texte ou une affirmation scientifique. Le moteur combine une
          pondération mathématique transparente à 5 critères, la corroboration
          RAG et l&apos;analyse IA en exposant explicitement la marge
          d&apos;incertitude.
        </p>
      </section>

      <section className="border border-[#E5E5E5] bg-[#F6F6F6] p-6 md:p-8 space-y-5">
        <div className="space-y-2.5">
          <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A]">
            Trois cas de démonstration (fiable, trompeur, difficile à vérifier)
          </p>
          <div className="flex flex-wrap gap-2">
            {INFO_INTOX_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setText(ex.text);
                  void runAnalysis(ex.text);
                }}
                className="font-louvre-label rounded-full border border-[#C6C6C6] bg-white px-4 py-2 text-[11px] font-semibold text-[#1A1A1A] transition hover:border-black hover:bg-black hover:text-white"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Texte à analyser pour sa fiabilité"
          className="w-full border border-[#C6C6C6] bg-white p-4 text-sm leading-relaxed text-black focus:border-black focus:outline-none"
        />

        <button
          type="button"
          disabled={loading}
          onClick={() => void runAnalysis()}
          className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-[#007A7C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#005F61] disabled:opacity-50"
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          {loading ? "Calcul mathématique & IA…" : "Estimer la fiabilité"}
        </button>
      </section>

      {result && (
        <div className="space-y-8">
          <section className="grid gap-6 border border-[#E5E5E5] bg-white p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-4 border-b border-[#E5E5E5] pb-5 md:border-r md:border-b-0 md:pr-6 md:pb-0">
              <p className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5A5A]">
                Indice de fiabilité
              </p>
              <p className="font-louvre-serif mt-2 text-6xl font-normal text-black tabular-nums">
                {result.reliabilityScore}
                <span className="text-xl text-[#707070]"> / 100</span>
              </p>
              <p className="mt-2 font-mono text-xs text-[#5A5A5A]">
                Marge d&apos;incertitude : ± {result.uncertaintyMargin} %
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`font-louvre-label px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    result.verdict === "Fiable"
                      ? "bg-[#007A7C] text-white"
                      : result.verdict === "Incertain / À vérifier"
                        ? "bg-[#1A1A1A] text-[#FFDB7D]"
                        : "bg-[#9B2226] text-white"
                  }`}
                >
                  {result.verdict}
                </span>
                <span className="font-louvre-label text-[11px] uppercase tracking-[0.12em] text-[#707070]">
                  {result.usedGemini
                    ? "Maths + RAG + Gemini"
                    : "Maths + RAG"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#333333]">
                {result.aiExplanation}
              </p>
            </div>
          </section>

          <section className="border border-[#E5E5E5] bg-white p-6 md:p-8 space-y-4">
            <h2 className="font-louvre-serif text-3xl text-black">
              Décomposition mathématique des 5 critères
            </h2>
            <div className="divide-y divide-[#E5E5E5]">
              {result.criteria.map((c) => (
                <div key={c.name} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-black">
                      {c.name}{" "}
                      <span className="font-normal text-[#707070]">
                        (poids {Math.round(c.weight * 100)} %)
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-[#007A7C]">
                      {c.score} / 100
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#E5E5E5]">
                    <div
                      className="h-full bg-[#007A7C]"
                      style={{ width: `${c.score}%` }}
                    />
                  </div>
                  <p className="text-xs font-light text-[#5A5A5A]">
                    {c.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="border border-[#E5E5E5] bg-white p-6 space-y-3">
              <h3 className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#007A7C]">
                Indices repérés dans le texte
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#333333]">
                {result.detectedClues.map((clue, i) => (
                  <li key={i}>{clue}</li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#C5A059] bg-[#F6F6F6] p-6 space-y-3">
              <h3 className="font-louvre-label flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-black">
                <HelpCircle className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                Ce qui reste incertain
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#333333]">
                {result.uncertainties.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      <section className="border border-[#E5E5E5] bg-[#F6F6F6] p-6 text-xs leading-relaxed text-[#5A5A5A] space-y-2">
        <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.16em] text-black">
          Méthode &amp; limites
        </p>
        <p>
          Score pondéré transparent sur 5 critères (sources 25 %, sobriété 25 %,
          cohérence physique/temporelle 25 %, corroboration RAG 15 %, structure
          lexicale 10 %) + ajustement sémantique borné (±15 pts). La marge
          d&apos;incertitude provient de l&apos;écart-type pondéré majoré en cas
          d&apos;absence de sources ou de projection 2027–2046.
        </p>
      </section>
    </div>
  );
}
