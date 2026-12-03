import { insertAuditLog, listAuditLogs, listExhibits } from "./store";
import type { AuditLog, Exhibit } from "./types";

export interface DataDetectiveReport {
  displayedTotalCount: number;
  displayedMeanImpact: number;
  naiveFormulaDescription: string;
  sourceRows: Array<{
    id: string;
    title: string;
    hall: string;
    year: number;
    impact_score: number | null;
    issue: "duplicate" | "missing_score" | "ok";
    issueDetail: string;
  }>;
  anomalies: Array<{
    id: string;
    exhibitId: string;
    exhibitTitle: string;
    anomalyType: string;
    explanation: string;
    initialCount: number;
    correctedCount: number;
    initialMean: number;
    correctedMean: number;
  }>;
  auditLogs: AuditLog[];
}

export async function buildDataDetectiveReport(): Promise<DataDetectiveReport> {
  const [{ exhibits }, auditLogs] = await Promise.all([
    listExhibits(),
    listAuditLogs(),
  ]);

  const displayedTotalCount = exhibits.length;
  // Calcul naïf affiché avant contrôle : inclut les doublons et traite null comme 0
  const naiveSum = exhibits.reduce(
    (acc, ex) => acc + (ex.impact_score ?? 0),
    0
  );
  const displayedMeanImpact =
    displayedTotalCount > 0
      ? Number((naiveSum / displayedTotalCount).toFixed(1))
      : 0;

  const seenTitles = new Map<string, Exhibit>();
  const sourceRows = exhibits.map((ex) => {
    const normalizedTitle = ex.title
      .toLowerCase()
      .replace(/\(copie.*?\)/g, "")
      .trim();
    const isDup =
      Boolean(ex.is_duplicate_anomaly) || seenTitles.has(normalizedTitle);
    if (!seenTitles.has(normalizedTitle)) {
      seenTitles.set(normalizedTitle, ex);
    }

    if (isDup) {
      return {
        id: ex.id,
        title: ex.title,
        hall: ex.hall,
        year: ex.year,
        impact_score: ex.impact_score,
        issue: "duplicate" as const,
        issueDetail: `Doublon détecté avec une fiche déjà exposée (${ex.hall}).`,
      };
    }

    if (ex.impact_score === null || ex.impact_score === undefined) {
      return {
        id: ex.id,
        title: ex.title,
        hall: ex.hall,
        year: ex.year,
        impact_score: ex.impact_score,
        issue: "missing_score" as const,
        issueDetail:
          "Score d'impact manquant (null), compté à tort comme 0/100 dans la moyenne naïve.",
      };
    }

    return {
      id: ex.id,
      title: ex.title,
      hall: ex.hall,
      year: ex.year,
      impact_score: ex.impact_score,
      issue: "ok" as const,
      issueDetail: "Donnée complète et unique.",
    };
  });

  // Calcul des métriques corrigées pour chaque type d'anomalie rejouable
  const validNonDup = exhibits.filter((ex) => {
    const row = sourceRows.find((r) => r.id === ex.id);
    return row?.issue !== "duplicate";
  });

  const anomalies: DataDetectiveReport["anomalies"] = [];

  const dupRows = sourceRows.filter((r) => r.issue === "duplicate");
  if (dupRows.length > 0) {
    const firstDup = dupRows[0];
    const withoutDupSum = validNonDup.reduce(
      (acc, ex) => acc + (ex.impact_score ?? 0),
      0
    );
    const correctedMean =
      validNonDup.length > 0
        ? Number((withoutDupSum / validNonDup.length).toFixed(1))
        : 0;

    anomalies.push({
      id: "anomaly-duplicate",
      exhibitId: firstDup.id,
      exhibitTitle: firstDup.title,
      anomalyType: "Doublon inter-salles",
      explanation: `L'œuvre « ${firstDup.title} » est comptée ${dupRows.length + 1} fois dans l'index du musée. En retirant le doublon, le catalogue réel passe de ${displayedTotalCount} à ${validNonDup.length} œuvres uniques et la moyenne passe de ${displayedMeanImpact} à ${correctedMean}/100.`,
      initialCount: displayedTotalCount,
      correctedCount: validNonDup.length,
      initialMean: displayedMeanImpact,
      correctedMean,
    });
  }

  const missingRows = sourceRows.filter((r) => r.issue === "missing_score");
  if (missingRows.length > 0) {
    const firstMissing = missingRows[0];
    const scoredOnly = exhibits.filter(
      (ex) => ex.impact_score !== null && ex.impact_score !== undefined
    );
    const scoredSum = scoredOnly.reduce(
      (acc, ex) => acc + (ex.impact_score ?? 0),
      0
    );
    const correctedMean =
      scoredOnly.length > 0
        ? Number((scoredSum / scoredOnly.length).toFixed(1))
        : 0;

    anomalies.push({
      id: "anomaly-missing-score",
      exhibitId: firstMissing.id,
      exhibitTitle: firstMissing.title,
      anomalyType: "Donnée manquante (score NULL compté comme 0)",
      explanation: `La fiche « ${firstMissing.title} » a un score manquant (NULL) traité à tort comme 0/100 par l'agrégat naïf. En excluant les fiches non notées de la moyenne (ou après imputation), l'indice passe de ${displayedMeanImpact} à ${correctedMean}/100.`,
      initialCount: displayedTotalCount,
      correctedCount: scoredOnly.length,
      initialMean: displayedMeanImpact,
      correctedMean,
    });
  }

  return {
    displayedTotalCount,
    displayedMeanImpact,
    naiveFormulaDescription:
      "Moyenne naïve = SUM(COALESCE(impact_score, 0)) / COUNT(*) sur toutes les fiches exposées (sans déduplication ni filtre des valeurs nulles).",
    sourceRows,
    anomalies,
    auditLogs,
  };
}

export async function recordAuditDecision(input: {
  exhibitId: string;
  exhibitTitle: string;
  anomalyType: string;
  initialMetric: number;
  correctedMetric: number;
  decision: "accepted" | "flagged";
  reason: string;
  reviewer?: string;
}): Promise<AuditLog> {
  return insertAuditLog({
    exhibit_id: input.exhibitId,
    exhibit_title: input.exhibitTitle,
    anomaly_type: input.anomalyType,
    initial_metric: input.initialMetric,
    corrected_metric: input.correctedMetric,
    decision: input.decision,
    reason: input.reason.trim() || "Décision enregistrée sans commentaire.",
    reviewer: input.reviewer?.trim() || "Jury / Visiteur",
  });
}
