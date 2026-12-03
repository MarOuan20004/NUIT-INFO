"use client";

import { useState } from "react";
import { HelpCircle, Scale, ShieldAlert } from "lucide-react";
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
    <div className="space-y-8">
      <section className="rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
            <ShieldAlert className="h-6 w-6 text-amber-300" aria-hidden="true" />
            Info ou Intox ? Les maths et l&apos;IA à l&apos;épreuve
          </h1>
          <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
            Défi A2TS · Maths, IA &amp; Esprit Critique
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Collez une fiche ou affirmation du Musée (2006–2046). Le module
          combine une{" "}
          <strong className="text-white">
            pondération mathématique transparente à 5 critères
          </strong>
          , la corroboration RAG et l&apos;analyse IA, tout en quantifiant{" "}
          <strong className="text-white">ce qui reste incertain</strong>.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4">
        <div>
          <p className="text-xs font-semibold text-slate-300">
            Exemples de démonstration (fiable, trompeur, difficile à vérifier) :
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {INFO_INTOX_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setText(ex.text);
                  void runAnalysis(ex.text);
                }}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400 hover:text-amber-300"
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
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
        />

        <button
          type="button"
          disabled={loading}
          onClick={() => void runAnalysis()}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
        >
          <Scale className="h-4 w-4" aria-hidden="true" />
          {loading ? "Calcul mathématique & IA..." : "Analyser la fiabilité"}
        </button>
      </section>

      {result && (
        <div className="space-y-6">
          {/* Score + Incertitude */}
          <section className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-5 text-center">
              <p className="text-xs uppercase text-slate-400">
                Indice de fiabilité estimé
              </p>
              <p className="mt-2 text-4xl font-extrabold text-amber-300">
                {result.reliabilityScore}
                <span className="text-lg text-slate-400"> / 100</span>
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Incertitude : ± {result.uncertaintyMargin} %
              </p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-slate-700 bg-slate-900/90 p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    result.verdict === "Fiable"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : result.verdict === "Incertain / À vérifier"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  Verdict : {result.verdict}
                </span>
                <span className="text-xs text-slate-400">
                  {result.usedGemini ? "Maths + RAG + Gemini" : "Maths + RAG"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {result.aiExplanation}
              </p>
            </div>
          </section>

          {/* Détail des 5 critères mathématiques */}
          <section className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-3">
            <h2 className="text-lg font-bold text-white">
              Décomposition mathématique du score
            </h2>
            <div className="space-y-3">
              {result.criteria.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">
                      {c.name} (poids {Math.round(c.weight * 100)} %)
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {c.score} / 100
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${c.score}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-slate-300">{c.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Indices & Incertitudes */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
              <h3 className="text-sm font-bold text-sky-300">
                Indices repérés dans le texte
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-200">
                {result.detectedClues.map((clue, i) => (
                  <li key={i}>{clue}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-amber-300">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                Ce qui reste incertain (limites du modèle)
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-200">
                {result.uncertainties.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
