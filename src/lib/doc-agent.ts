import { generateGeminiJson } from "./gemini";
import { retrieveRelevantExhibits } from "./rag";
import type { DocAgentDiffField, DocAgentResult, DocAgentStep } from "./types";

interface ExtractedDraft {
  title: string;
  year: number;
  hall: string;
  inventor: string;
  summary: string;
  details: string;
  impact_score: number;
  missingOrContradictions: string[];
}

function deterministicExtract(rawText: string): ExtractedDraft {
  const yearMatch = rawText.match(/\b(20[0-4][0-9])\b/);
  const year = yearMatch
    ? Math.min(2046, Math.max(2006, Number(yearMatch[1])))
    : 2035;

  const lines = rawText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstLine = (lines[0] ?? "Souvenir d'invention du futur")
    .replace(/^(titre|invention|projet)\s*:\s*/i, "")
    .slice(0, 90);

  const lower = rawText.toLowerCase();
  let hall = "IA & Sciences";
  if (/(climat|solaire|eau|oc[eé]an|carbone|mycelium|batterie)/.test(lower)) {
    hall = "Climat & Énergie";
  } else if (/(sant[eé]|adn|m[eé]dic|vaccin|g[eé]n[eé]tique|prot[eé]ine)/.test(lower)) {
    hall = "Santé & Vivant";
  } else if (/(l[eé]pine|bricol|hasard|pluie|low-tech)/.test(lower)) {
    hall = "Concours Lépine & Hasards Heureux";
  } else if (/(sourd|accessibilit|handicap|signe|inclusion)/.test(lower)) {
    hall = "Accessibilité & Lien Social";
  }

  const invMatch = rawText.match(
    /(?:inventeur|par|auteur|equipe|collectif)\s*:\s*([^\n.;]+)/i
  );
  const inventor = invMatch
    ? invMatch[1].trim()
    : year <= 2026
      ? "Collectif scientifique (à préciser)"
      : "Voyageur temporel 2046 (collectif non nommé)";

  const cleanSummary =
    lines.slice(0, 2).join(" ").slice(0, 180) ||
    "Invention issue des archives 2006–2046 restaurée par DocAgent.";

  const missing: string[] = [];
  if (!yearMatch) {
    missing.push("Année exacte absente (estimation par défaut : 2035, borne 2006–2046).");
  }
  if (!invMatch) {
    missing.push("Inventeur ou collectif porteur non précisé dans le texte source.");
  }
  if (!/(http|doi|nobel|brevet|source|etude|étude)/i.test(rawText)) {
    missing.push("Aucune source ou référence vérifiable citée.");
  }
  if (rawText.trim().length < 120) {
    missing.push("Description courte : contexte d'impact sociétal incomplet.");
  }

  const rawYears = Array.from(rawText.matchAll(/\b(19\d\d|20[5-9]\d)\b/g)).map(
    (m) => m[1]
  );
  if (rawYears.length > 0) {
    missing.push(
      `Incohérence temporelle détectée : année(s) hors fenêtre du Musée 2006–2046 (${rawYears.join(", ")}).`
    );
  }

  const improvedDetails = `${rawText.trim()}\n\n[Note DocAgent] Fiche normalisée pour la salle « ${hall} » (${year}). ${
    missing.length > 0
      ? `Points à compléter : ${missing.join(" ")}`
      : "Cohérence structurelle validée."
  }`;

  return {
    title: firstLine,
    year,
    hall,
    inventor,
    summary: cleanSummary,
    details: improvedDetails,
    impact_score: year <= 2026 ? 85 : 82,
    missingOrContradictions: missing,
  };
}

export async function runDocAgentPipeline(
  rawText: string,
  instruction = "Corriger, structurer pour le musée 2006–2046 et signaler les incohérences"
): Promise<DocAgentResult> {
  const steps: DocAgentStep[] = [];

  // Agent 1 : Analyseur structurel
  const t1 = Date.now();
  const baseExtract = deterministicExtract(rawText);
  const { data: analyzerJson, usedGemini: usedA1 } =
    await generateGeminiJson<{
      title: string;
      year: number;
      hall: string;
      inventor: string;
      keyClaims: string[];
    }>(
      "Tu es Agent-Analyseur dans un pipeline documentaire multi-agents pour un musée des réussites de l'Humanité (2006-2046). Extrais les entités clés en JSON: {title, year (int 2006..2046), hall (un parmi: 'IA & Sciences', 'Climat & Énergie', 'Santé & Vivant', 'Concours Lépine & Hasards Heureux', 'Accessibilité & Lien Social'), inventor, keyClaims: string[]}.",
      `Texte soumis :\n${rawText}\n\nInstruction utilisateur : ${instruction}`
    );

  const extractedTitle = analyzerJson?.title || baseExtract.title;
  const extractedYear = Math.min(
    2046,
    Math.max(2006, Math.round(analyzerJson?.year || baseExtract.year))
  );
  const extractedHall = analyzerJson?.hall || baseExtract.hall;
  const extractedInventor = analyzerJson?.inventor || baseExtract.inventor;

  steps.push({
    agent: "Agent 1 — Analyseur",
    role: "Extraction sémantique & structuration",
    output: `Titre détecté: "${extractedTitle}" | Année: ${extractedYear} | Salle: ${extractedHall} | Porteur: ${extractedInventor}`,
    durationMs: Date.now() - t1,
  });

  // Agent 2 : Chercheur RAG
  const t2 = Date.now();
  const ragRes = await retrieveRelevantExhibits(
    `${extractedTitle} ${rawText.slice(0, 300)}`,
    3
  );
  const ragMatches = ragRes.matches.map((m) => ({
    title: m.title,
    year: m.year,
    similarity: Number((m.similarity ?? 0).toFixed(2)),
  }));
  steps.push({
    agent: "Agent 2 — Chercheur RAG",
    role: `Interrogation vectorielle (${ragRes.backend})`,
    output:
      ragMatches.length > 0
        ? `Œuvres proches trouvées : ${ragMatches
            .map((r) => `${r.title} (${r.year}, sim=${r.similarity})`)
            .join(" ; ")}`
        : "Aucun doublon ou archive proche dans le catalogue.",
    durationMs: Date.now() - t2,
  });

  // Agent 3 & 4 : Vérificateur + Rédacteur
  const t3 = Date.now();
  const { data: editorJson, usedGemini: usedA3 } =
    await generateGeminiJson<{
      missingOrContradictions: string[];
      improvedSummary: string;
      improvedDetails: string;
      impact_score: number;
    }>(
      "Tu es le binôme Agent-Vérificateur + Agent-Rédacteur pour le Musée des Réussites de l'Humanité (2006-2046). Corrige l'orthographe, améliore la clarté muséale selon l'instruction utilisateur, détecte les contradictions/informations manquantes (sans inventer de faits faux), et attribue un score d'impact estimé (0..100). Réponds en JSON strict: {missingOrContradictions: string[], improvedSummary: string, improvedDetails: string, impact_score: number}.",
      `Texte initial :\n${rawText}\n\nInstruction utilisateur : ${instruction}\n\nEntités extraites : ${extractedTitle} (${extractedYear}, ${extractedHall}, ${extractedInventor})\n\nŒuvres proches (RAG) : ${JSON.stringify(ragMatches)}`
    );

  const missingOrContradictions =
    editorJson?.missingOrContradictions ?? baseExtract.missingOrContradictions;

  steps.push({
    agent: "Agent 3 — Vérificateur",
    role: "Contrôle de cohérence & lacunes",
    output:
      missingOrContradictions.length > 0
        ? `${missingOrContradictions.length} point(s) relevé(s) : ${missingOrContradictions.join(" | ")}`
        : "Aucune contradiction ou information critique manquante.",
    durationMs: Math.max(12, Math.round((Date.now() - t3) * 0.45)),
  });

  const proposedExhibit = {
    title: extractedTitle,
    year: extractedYear,
    hall: extractedHall,
    inventor: extractedInventor,
    summary: editorJson?.improvedSummary || baseExtract.summary,
    details: editorJson?.improvedDetails || baseExtract.details,
    impact_score: Math.min(
      100,
      Math.max(10, Math.round(editorJson?.impact_score ?? baseExtract.impact_score))
    ),
  };

  steps.push({
    agent: "Agent 4 — Rédacteur",
    role: "Reformulation, diff & synthèse muséale",
    output: `Fiche restructurée (${proposedExhibit.summary.length} car. de résumé) prête pour validation avant publication.`,
    durationMs: Math.max(15, Math.round((Date.now() - t3) * 0.55)),
  });

  const diffs: DocAgentDiffField[] = [
    {
      field: "Titre muséal",
      before: rawText.split("\n")[0]?.slice(0, 80) || "(non structuré)",
      after: proposedExhibit.title,
      changed:
        (rawText.split("\n")[0]?.trim() || "") !== proposedExhibit.title,
    },
    {
      field: "Époque & Salle",
      before: "(non classé)",
      after: `${proposedExhibit.year} — ${proposedExhibit.hall}`,
      changed: true,
    },
    {
      field: "Résumé d'exposition",
      before: rawText.trim().slice(0, 140),
      after: proposedExhibit.summary,
      changed: rawText.trim() !== proposedExhibit.summary,
    },
    {
      field: "Notice complète corrigée",
      before: rawText.trim(),
      after: proposedExhibit.details,
      changed: rawText.trim() !== proposedExhibit.details,
    },
  ];

  const structuredSynthesisMarkdown = [
    `# ${proposedExhibit.title}`,
    `**Année :** ${proposedExhibit.year} | **Salle :** ${proposedExhibit.hall} | **Porteur :** ${proposedExhibit.inventor}`,
    `**Score d'impact estimé :** ${proposedExhibit.impact_score}/100`,
    "",
    "## Résumé d'exposition",
    proposedExhibit.summary,
    "",
    "## Notice détaillée",
    proposedExhibit.details,
    "",
    "## Points de vigilance & lacunes détectées",
    ...(missingOrContradictions.length > 0
      ? missingOrContradictions.map((m) => `- ${m}`)
      : ["- Aucune anomalie majeure détectée."]),
    "",
    "## Liens avec le catalogue (RAG)",
    ...(ragMatches.length > 0
      ? ragMatches.map(
          (r) => `- ${r.title} (${r.year}) — similarité ${Math.round(r.similarity * 100)}%`
        )
      : ["- Nouvelle thématique sans équivalent direct."]),
  ].join("\n");

  return {
    steps,
    proposedExhibit,
    missingOrContradictions,
    diffs,
    structuredSynthesisMarkdown,
    ragMatches,
    usedGemini: usedA1 || usedA3,
  };
}
