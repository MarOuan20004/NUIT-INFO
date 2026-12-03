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
      {/* En-tête éditorial */}
      <section className="border-b border-[#E3DDD2] pb-8 space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1B3B6F]">
          Défi A2TS · Mathématiques, IA &amp; Esprit Critique
        </p>
        <h1 className="font-serif text-3xl font-normal tracking-tight text-[#141413] md:text-4xl">
          Info ou Intox ? Authentification des archives
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5C5952]">
          Collez un texte ou une affirmation scientifique. Le module calcule un
          score pondéré transparent sur 5 critères, le croise avec le RAG du
          musée et expose explicitement la marge d&apos;incertitude.
        </p>
      </section>

      {/* Zone de saisie + 3 démonstrations */}
      <section className="border border-[#E3DDD2] bg-white p-6 md:p-8 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C5952]">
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
                className="border border-[#D4CEC2] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F]"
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
          className="w-full border border-[#D4CEC2] bg-[#FAF8F4] p-4 text-sm leading-relaxed text-[#141413] focus:border-[#1B3B6F] focus:bg-white focus:outline-none"
        />

        <button
          type="button"
          disabled={loading}
          onClick={() => void runAnalysis()}
          className="inline-flex items-center gap-2 bg-[#1B3B6F] px-6 py-3 text-xs font-medium tracking-wide text-white transition hover:bg-[#132C54] disabled:opacity-50"
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          {loading ? "Calcul mathématique & IA…" : "Estimer la fiabilité"}
        </button>
      </section>

      {result && (
        <div className="space-y-8">
          {/* Synthèse score + incertitude */}
          <section className="grid gap-6 md:grid-cols-12 border border-[#E3DDD2] bg-white p-6 md:p-8">
            <div className="md:col-span-4 border-b border-[#E3DDD2] pb-5 md:border-r md:border-b-0 md:pr-6 md:pb-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C5952]">
                Fiabilité estimée
              </p>
              <p className="mt-2 font-serif text-5xl font-light text-[#141413] tabular-nums">
                {result.reliabilityScore}
                <span className="text-xl text-[#8C877D]"> / 100</span>
              </p>
              <p className="mt-2 font-mono text-xs text-[#5C5952]">
                Marge d&apos;incertitude : ± {result.uncertaintyMargin} %
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
                    result.verdict === "Fiable"
                      ? "bg-[#EAF4EE] text-[#2D6A4F]"
                      : result.verdict === "Incertain / À vérifier"
                        ? "bg-[#FBF3E0] text-[#9A6700]"
                        : "bg-[#FBEAEA] text-[#9B2226]"
                  }`}
                >
                  {result.verdict}
                </span>
                <span className="text-xs text-[#5C5952]">
                  {result.usedGemini
                    ? "Score pondéré + RAG + Gemini"
                    : "Score pondéré + RAG"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#2C2B28]">
                {result.aiExplanation}
              </p>
            </div>
          </section>

          {/* Décomposition mathématique */}
          <section className="border border-[#E3DDD2] bg-white p-6 md:p-8 space-y-4">
            <h2 className="font-serif text-2xl text-[#141413]">
              Décomposition mathématique des 5 critères
            </h2>
            <div className="divide-y divide-[#E3DDD2]">
              {result.criteria.map((c) => (
                <div key={c.name} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#141413]">
                      {c.name}{" "}
                      <span className="font-normal text-[#5C5952]">
                        (poids {Math.round(c.weight * 100)} %)
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-[#1B3B6F] tabular-nums">
                      {c.score} / 100
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#ECE7DC]">
                    <div
                      className="h-full bg-[#1B3B6F]"
                      style={{ width: `${c.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#5C5952]">{c.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Indices & Incertitudes */}
          <section className="grid gap-6 md:grid-cols-2">
            <div className="border border-[#E3DDD2] bg-white p-6 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B3B6F]">
                Indices repérés dans le texte
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#2C2B28]">
                {result.detectedClues.map((clue, i) => (
                  <li key={i}>{clue}</li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#9A6700] bg-[#FBF7EE] p-6 space-y-3">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6700]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                Ce qui reste incertain
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#2C2B28]">
                {result.uncertainties.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* Méthode & Limites (requis pour le jury A2TS) */}
      <section className="border border-[#E3DDD2] bg-[#F2EFE8]/70 p-6 text-xs leading-relaxed text-[#5C5952] space-y-2">
        <p className="font-semibold uppercase tracking-[0.16em] text-[#141413]">
          Méthode &amp; limites du module
        </p>
        <p>
          Le score final combine une moyenne pondérée transparente de 5 indices
          observables (sources/chiffres 25 %, sobriété rhétorique 25 %,
          cohérence physique &amp; temporelle 25 %, corroboration vectorielle
          RAG 15 %, structure lexicale 10 %) et un ajustement sémantique borné
          (±15 pts). La marge d&apos;incertitude provient de l&apos;écart-type
          pondéré entre critères, majoré en cas d&apos;absence de sources ou de
          projection future (2027–2046). Ce module est une aide à l&apos;esprit
          critique et ne remplace pas la vérification des sources primaires.
        </p>
      </section>
    </div>
  );
}
