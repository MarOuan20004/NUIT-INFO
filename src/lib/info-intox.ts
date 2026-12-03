import { generateGeminiJson } from "./gemini";
import { retrieveRelevantExhibits } from "./rag";
import type { InfoIntoxCriterion, InfoIntoxResult } from "./types";

export interface InfoIntoxDemoExample {
  id: string;
  label: string;
  category: "Fiable" | "Trompeur" | "Difficile à vérifier";
  text: string;
}

export const INFO_INTOX_EXAMPLES: InfoIntoxDemoExample[] = [
  {
    id: "ex-reliable",
    label: "1. Fiable — AlphaFold 2 (2020)",
    category: "Fiable",
    text: "En 2020, lors du benchmark CASP14, le système d'intelligence artificielle AlphaFold 2 développé par DeepMind a atteint une précision médiane inférieure à 1,6 angström pour prédire la structure tridimensionnelle des protéines à partir de leur séquence d'acides aminés. Plus de 200 millions de structures ont ensuite été publiées en accès ouvert avec l'EMBL-EBI (DOI: 10.1038/s41586-021-03819-2), valant le prix Nobel de chimie 2024 à Demis Hassabis et John Jumper.",
  },
  {
    id: "ex-misleading",
    label: "2. Trompeur — Générateur quantique perpétuel",
    category: "Trompeur",
    text: "RÉVÉLATION CHOC ! Un inventeur anonyme vient de breveter une batterie quantique à énergie infinie qui produit 500 % d'énergie de plus qu'elle n'en consomme en violant la thermodynamique grâce aux vibrations cosmiques ! Tous les gouvernements cachent ce secret miracle qui rend l'électricité 100 % gratuite dès demain, sans aucune perte ni source de chaleur !!",
  },
  {
    id: "ex-uncertain",
    label: "3. Difficile à vérifier — Souvenir 2044 (Bio-corail)",
    category: "Difficile à vérifier",
    text: "D'après des notes fragmentaires rapportées de 2044, des récifs bioréceptifs imprimés en carbonate marin couplés à des micro-algues sélectionnées auraient restauré environ 60 % de la couverture corallienne de trois lagons pilotes. Aucun protocole expérimental complet ni publication pair-à-pair de 2044 n'est encore disponible pour confirmer ces chiffres en 2026.",
  },
];

export async function analyzeInfoIntox(
  text: string
): Promise<InfoIntoxResult> {
  const clean = text.trim();
  const ragRes = await retrieveRelevantExhibits(clean.slice(0, 500), 3);
  const ragReferences = ragRes.matches.map((m) => ({
    title: m.title,
    year: m.year,
    trust_status: m.trust_status,
    similarity: Number((m.similarity ?? 0).toFixed(2)),
  }));

  // 1. Critères mathématiques explicables (modèle pondéré transparent)
  const hasSources =
    /(doi|https?:\/\/|nobel|embl|nature|science|arxiv|etude|étude|publication|casp|20[0-2][0-6])/i.test(
      clean
    );
  const numbersCount = (clean.match(/\b\d+(?:[.,]\d+)?\s*(?:%|°c|ans|millions|angstr[oö]m|gw|kwh)?\b/gi) ?? [])
    .length;
  const specificityScore = Math.min(100, 30 + (hasSources ? 40 : 0) + Math.min(30, numbersCount * 10));

  const hypeMatches = clean.match(
    /(choc|miracle|secret|cach[eé]|infini|100\s*%\s*gratuit|perpetuel|perp[eé]tuel|jamais vu|tous les gouvernements|violant la thermodynamique|révélation|!!!)/gi
  ) ?? [];
  const exclamations = (clean.match(/!/g) ?? []).length;
  const rhetoricPenalty = Math.min(85, hypeMatches.length * 22 + exclamations * 6);
  const sobrietyScore = Math.max(5, 100 - rhetoricPenalty);

  const physicsRedFlags =
    /(500\s*%\s*d'[eé]nergie|mouvement perp[eé]tuel|violant la thermodynamique|énergie infinie|[eé]nergie infinie|vibrations cosmiques|sans aucune perte)/i.test(
      clean
    );
  const futureYearMatch = clean.match(/\b(202[7-9]|203\d|204[0-6])\b/);
  const plausibilityScore = physicsRedFlags
    ? 10
    : futureYearMatch
      ? 62
      : 88;

  const verifiedMatches = ragReferences.filter(
    (r) => r.trust_status === "verified" && r.similarity >= 0.35
  );
  const topSim = ragReferences[0]?.similarity ?? 0;
  const ragCorroborationScore =
    verifiedMatches.length > 0
      ? Math.min(98, Math.round(55 + topSim * 45))
      : topSim >= 0.35
        ? 58
        : 40;

  // Mesure lexicale simple (diversité type-token / structure)
  const words = clean.toLowerCase().split(/\s+/).filter(Boolean);
  const uniqueRatio = words.length > 0 ? new Set(words).size / words.length : 0;
  const structureScore = Math.min(
    95,
    Math.round(Math.min(1, words.length / 40) * 55 + uniqueRatio * 45)
  );

  const criteria: InfoIntoxCriterion[] = [
    {
      name: "Spécificité factuelle & sources",
      score: specificityScore,
      weight: 0.25,
      explanation: hasSources
        ? `Références identifiables détectées et ${numbersCount} donnée(s) chiffrée(s).`
        : `Absence de source vérifiable explicite (${numbersCount} donnée(s) chiffrée(s)).`,
    },
    {
      name: "Sobriété rhétorique (anti-sensationnalisme)",
      score: sobrietyScore,
      weight: 0.25,
      explanation:
        hypeMatches.length > 0
          ? `${hypeMatches.length} marqueur(s) sensationnaliste(s) détecté(s) : ${hypeMatches.slice(0, 3).join(", ")}.`
          : "Ton neutre et informatif sans marqueur sensationnaliste.",
    },
    {
      name: "Cohérence physique & temporelle",
      score: plausibilityScore,
      weight: 0.25,
      explanation: physicsRedFlags
        ? "Contradiction directe avec les lois de conservation de l'énergie / thermodynamique."
        : futureYearMatch
          ? `Projection future (${futureYearMatch[0]}) : plausible mais non encore observée expérimentalement.`
          : "Cohérent avec les lois physiques et la fenêtre historique 2006–2026.",
    },
    {
      name: "Corroboration RAG (Base du Musée)",
      score: ragCorroborationScore,
      weight: 0.15,
      explanation:
        verifiedMatches.length > 0
          ? `Corroboré par « ${verifiedMatches[0].title} » (similarité ${Math.round(verifiedMatches[0].similarity * 100)}%).`
          : "Aucune correspondance vérifiée forte dans le catalogue RAG actuel.",
    },
    {
      name: "Richesse & structure informative",
      score: structureScore,
      weight: 0.1,
      explanation: `${words.length} mots analysés, diversité lexicale ${Math.round(uniqueRatio * 100)}%.`,
    },
  ];

  const mathScore = Math.round(
    criteria.reduce((acc, c) => acc + c.score * c.weight, 0)
  );

  // Calcul explicite de l'incertitude (écart-type pondéré + facteur futur/absence de sources)
  const variance = criteria.reduce(
    (acc, c) => acc + c.weight * Math.pow(c.score - mathScore, 2),
    0
  );
  const stdDev = Math.sqrt(variance);
  const epistemicPenalty = (futureYearMatch ? 10 : 0) + (!hasSources ? 6 : 0);
  const baseUncertainty = Math.min(
    32,
    Math.max(5, Math.round(stdDev * 0.45 + epistemicPenalty))
  );

  const { data: aiJson, usedGemini } = await generateGeminiJson<{
    aiAdjustment: number;
    detectedClues: string[];
    uncertainties: string[];
    explanation: string;
  }>(
    "Tu es un module d'esprit critique (Maths + IA) évaluant la fiabilité d'un texte scientifique/historique (2006-2046). Ne donne jamais une certitude absolue sans preuve. Explique ce qui est fiable, trompeur ou incertain. Réponds en JSON strict: {aiAdjustment (int -15..15), detectedClues: string[], uncertainties: string[], explanation: string}.",
    `Texte analysé :\n${clean}\n\nScore mathématique initial : ${mathScore}/100 (±${baseUncertainty}%)\nCritères : ${JSON.stringify(criteria)}\nCorrespondances RAG : ${JSON.stringify(ragReferences)}`
  );

  const finalScore = Math.min(
    99,
    Math.max(3, mathScore + (aiJson?.aiAdjustment ?? 0))
  );

  const verdict: InfoIntoxResult["verdict"] =
    finalScore >= 72
      ? "Fiable"
      : finalScore >= 45
        ? "Incertain / À vérifier"
        : "Trompeur / Intox probable";

  const defaultClues: string[] = [];
  if (hasSources) defaultClues.push("Présence de références ou d'identifiants scientifiques (DOI / benchmark / prix).");
  if (hypeMatches.length > 0) defaultClues.push(`Vocabulaire hyperbolique repéré (${hypeMatches.slice(0, 3).join(", ")}).`);
  if (physicsRedFlags) defaultClues.push("Affirmation incompatible avec la conservation de l'énergie.");
  if (futureYearMatch) defaultClues.push(`Ancrage temporel futur (${futureYearMatch[0]}) relevant d'un scénario prospectif.`);
  if (defaultClues.length === 0) defaultClues.push("Énoncé court reposant principalement sur des affirmations générales.");

  const defaultUncertainties: string[] = [];
  if (!hasSources) defaultUncertainties.push("Impossible de vérifier la source primaire à partir du seul texte fourni.");
  if (futureYearMatch) defaultUncertainties.push(`Les événements datés de ${futureYearMatch[0]} ne peuvent pas encore être corroborés par des publications passées.`);
  if (verifiedMatches.length === 0) defaultUncertainties.push("Absence de correspondance vérifiée dans la base vectorielle du musée.");
  if (defaultUncertainties.length === 0) defaultUncertainties.push("Seule une vérification manuelle des liens/DOI externes garantit l'intégrité des chiffres cités.");

  return {
    reliabilityScore: finalScore,
    uncertaintyMargin: baseUncertainty,
    verdict,
    criteria,
    detectedClues: aiJson?.detectedClues?.length ? aiJson.detectedClues : defaultClues,
    uncertainties: aiJson?.uncertainties?.length ? aiJson.uncertainties : defaultUncertainties,
    ragReferences,
    aiExplanation:
      aiJson?.explanation ||
      `Le score pondéré de ${finalScore}/100 (±${baseUncertainty} %) combine les 5 critères mathématiques ci-dessus (sources, sobriété, cohérence physique, corroboration RAG, structure). ${
        verdict === "Incertain / À vérifier"
          ? "La marge d'incertitude élevée impose de recouper les sources avant exposition permanente."
          : ""
      }`.trim(),
    usedGemini,
  };
}
