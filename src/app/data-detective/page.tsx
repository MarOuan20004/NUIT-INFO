"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileSearch,
  History,
  Play,
} from "lucide-react";
import type { DataDetectiveReport } from "@/lib/data-detective";

export default function DataDetectivePage() {
  const [report, setReport] = useState<DataDetectiveReport | null>(null);
  const [selectedAnomalyId, setSelectedAnomalyId] = useState<string | null>(
    null
  );
  const [reason, setReason] = useState("");
  const [reviewer, setReviewer] = useState("Équipe ENSIMAG");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function loadReport() {
    const res = await fetch("/api/audit");
    const data = (await res.json()) as DataDetectiveReport;
    setReport(data);
    if (!selectedAnomalyId && data.anomalies.length > 0) {
      setSelectedAnomalyId(data.anomalies[0].id);
    }
  }

  useEffect(() => {
    void loadReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeAnomaly = report?.anomalies.find(
    (a) => a.id === selectedAnomalyId
  );

  async function submitDecision(decision: "accepted" | "flagged") {
    if (!activeAnomaly) return;
    if (reason.trim().length < 3) {
      setStatusMsg("Veuillez saisir un motif (au moins 3 caractères) pour la traçabilité.");
      return;
    }
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exhibitId: activeAnomaly.exhibitId,
          exhibitTitle: activeAnomaly.exhibitTitle,
          anomalyType: activeAnomaly.anomalyType,
          initialMetric: activeAnomaly.initialMean,
          correctedMetric: activeAnomaly.correctedMean,
          decision,
          reason,
          reviewer,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setStatusMsg(err.error ?? "Erreur lors de l'enregistrement.");
        return;
      }
      setReason("");
      setStatusMsg(
        decision === "accepted"
          ? "Correction acceptée et enregistrée dans le journal d'audit."
          : "Anomalie laissée à vérifier — motif enregistré dans le journal."
      );
      await loadReport();
    } finally {
      setSubmitting(false);
    }
  }

  if (!report) {
    return (
      <div className="p-8 text-center text-sm text-slate-300">
        Chargement de l&apos;audit Data Detective...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-emerald-400/30 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
            <FileSearch className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            Data Detective : Peut-on faire confiance à ce résultat ?
          </h1>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            Défi BGH Experts &amp; Conseils
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-300">
          Sur la page d&apos;accueil, le Musée affiche{" "}
          <strong className="text-white">
            {report.displayedTotalCount} œuvres exposées
          </strong>{" "}
          avec un indice d&apos;impact moyen de{" "}
          <strong className="text-amber-300">
            {report.displayedMeanImpact} / 100
          </strong>
          . Cet écran expose les données sources, la règle de calcul exacte et
          permet de rejouer les anomalies détectées.
        </p>

        <div className="mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4 text-xs text-slate-300">
          <strong className="text-emerald-300">Règle de calcul actuelle :</strong>{" "}
          {report.naiveFormulaDescription}
        </div>
      </section>

      {/* Rejouer un cas d'incohérence */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Play className="h-5 w-5 text-amber-300" aria-hidden="true" />
            1. Rejouer un cas d&apos;incohérence
          </h2>

          <div className="flex flex-wrap gap-2">
            {report.anomalies.map((anom) => (
              <button
                key={anom.id}
                type="button"
                onClick={() => setSelectedAnomalyId(anom.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  selectedAnomalyId === anom.id
                    ? "bg-amber-400 text-slate-950"
                    : "bg-slate-950 text-slate-200 border border-slate-700 hover:bg-slate-800"
                }`}
              >
                {anom.anomalyType}
              </button>
            ))}
          </div>

          {activeAnomaly && (
            <div className="space-y-4 rounded-xl border border-amber-400/30 bg-slate-950 p-4">
              <p className="text-sm font-bold text-amber-300">
                {activeAnomaly.exhibitTitle}
              </p>
              <p className="text-xs leading-relaxed text-slate-300">
                {activeAnomaly.explanation}
              </p>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3">
                  <p className="text-[11px] uppercase text-rose-300">
                    Résultat initial affiché
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    {activeAnomaly.initialMean} / 100
                  </p>
                  <p className="text-xs text-slate-400">
                    ({activeAnomaly.initialCount} fiches comptées)
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                  <p className="text-[11px] uppercase text-emerald-300">
                    Estimé après correction
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    {activeAnomaly.correctedMean} / 100
                  </p>
                  <p className="text-xs text-slate-400">
                    ({activeAnomaly.correctedCount} fiches valides)
                  </p>
                </div>
              </div>

              {/* Décision & traçabilité */}
              <div className="space-y-2 border-t border-slate-800 pt-3">
                <label className="block text-xs font-semibold text-slate-300">
                  Votre nom / rôle
                  <input
                    value={reviewer}
                    onChange={(e) => setReviewer(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-300">
                  Motif de votre décision (obligatoire pour la traçabilité)
                  <textarea
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Ex : Doublon inter-salles confirmé sur AlphaFold, correction validée."
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                </label>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void submitDecision("accepted")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Accepter la correction
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void submitDecision("flagged")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/15 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/25 disabled:opacity-50"
                  >
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Laisser l&apos;anomalie à vérifier
                  </button>
                </div>

                {statusMsg && (
                  <p className="text-xs text-emerald-300 pt-1">{statusMsg}</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Journal d'audit consultable */}
        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <History className="h-5 w-5 text-sky-400" aria-hidden="true" />
            2. Traçabilité des décisions (Journal d&apos;audit)
          </h2>

          <div className="space-y-3 max-h-[430px] overflow-y-auto pr-1">
            {report.auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-bold ${
                      log.decision === "accepted"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {log.decision === "accepted"
                      ? "Correction acceptée"
                      : "Laissée à vérifier"}
                  </span>
                  <span className="text-slate-500">
                    {new Date(log.created_at).toLocaleString("fr-FR")}
                  </span>
                </div>
                <p className="mt-1.5 font-semibold text-white">
                  {log.exhibit_title} — {log.anomaly_type}
                </p>
                <p className="mt-1 text-slate-300">
                  Impact : {log.initial_metric} → {log.corrected_metric}/100
                </p>
                <p className="mt-1 text-slate-400">
                  <strong>Motif ({log.reviewer}) :</strong> {log.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Données sources inspectables */}
      <section className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6">
        <h2 className="text-lg font-bold text-white">
          3. Données sources utilisées pour le calcul
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr>
                <th className="py-2 pr-4">Œuvre</th>
                <th className="py-2 pr-4">Salle</th>
                <th className="py-2 pr-4">Année</th>
                <th className="py-2 pr-4">Score brut</th>
                <th className="py-2">Contrôle cohérence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {report.sourceRows.map((row) => (
                <tr key={row.id}>
                  <td className="py-2.5 pr-4 font-medium text-white">
                    {row.title}
                  </td>
                  <td className="py-2.5 pr-4 text-slate-300">{row.hall}</td>
                  <td className="py-2.5 pr-4 text-slate-300">{row.year}</td>
                  <td className="py-2.5 pr-4 font-mono text-slate-200">
                    {row.impact_score ?? "NULL"}
                  </td>
                  <td className="py-2.5">
                    {row.issue === "ok" ? (
                      <span className="text-emerald-400">{row.issueDetail}</span>
                    ) : (
                      <span className="font-semibold text-rose-300">
                        {row.issueDetail}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
