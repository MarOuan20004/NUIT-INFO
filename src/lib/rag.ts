import { generateEmbedding768, generateGeminiJson } from "./gemini";
import { withResolvedImage } from "./images";
import {
  getMemoryExhibitsWithVectors,
  getSupabaseClient,
  insertExhibit,
  listExhibits,
} from "./store";
import type { Era, Exhibit, TrustStatus } from "./types";

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}

function lexicalOverlap(query: string, text: string): number {
  const qWords = new Set(
    query
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3)
  );
  if (qWords.size === 0) return 0;
  const tLower = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  let hits = 0;
  for (const w of qWords) {
    if (tLower.includes(w)) hits++;
  }
  return hits / qWords.size;
}

export async function retrieveRelevantExhibits(
  query: string,
  limit = 4
): Promise<{
  matches: Exhibit[];
  usedGeminiEmbedding: boolean;
  backend: "supabase-pgvector" | "memory-cosine";
}> {
  const { embedding, usedGemini } = await generateEmbedding768(query);
  const supabase = getSupabaseClient();

  if (supabase) {
    // Ensure seed exists before querying RPC
    await listExhibits();
    const { data, error } = await supabase.rpc("match_exhibits", {
      query_embedding: embedding,
      match_threshold: 0.1,
      match_count: limit,
    });

    if (!error && Array.isArray(data) && data.length > 0) {
      return {
        matches: (data as Exhibit[])
          .filter((m) => m.slug !== "alphafold-repliement-proteines-doublon")
          .map((m) => withResolvedImage(m)),
        usedGeminiEmbedding: usedGemini,
        backend: "supabase-pgvector",
      };
    }
  }

  // Fallback hybride cosinus + recouvrement lexical sur les vecteurs en mémoire
  const memExhibits = getMemoryExhibitsWithVectors();
  const scored = memExhibits
    .map((ex) => {
      const cos = cosineSimilarity(embedding, ex.embedding);
      const lex = lexicalOverlap(
        query,
        `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`
      );
      const similarity = Math.min(0.99, Math.max(0, cos * 0.65 + lex * 0.35));
      const { embedding: _e, ...rest } = ex;
      void _e;
      return withResolvedImage({ ...rest, similarity: Number(similarity.toFixed(3)) });
    })
    .sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0))
    .slice(0, limit);

  return {
    matches: scored,
    usedGeminiEmbedding: usedGemini,
    backend: "memory-cosine",
  };
}

export async function ingestExhibitToRag(input: {
  title: string;
  year: number;
  hall: string;
  inventor: string;
  summary: string;
  details: string;
  source_url?: string;
  image_url?: string;
  impact_score?: number | null;
  trust_status?: TrustStatus;
}): Promise<{
  exhibit: Exhibit;
  storageMode: "supabase" | "memory";
  usedGeminiEmbedding: boolean;
}> {
  const safeYear = Math.min(2046, Math.max(2006, Math.round(input.year)));
  const era: Era = safeYear <= 2026 ? "2006-2026" : "2027-2046";
  const slugBase = input.title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  const slug = `${slugBase}-${safeYear}-${Date.now().toString().slice(-4)}`;

  const fullText = `${input.title} (${safeYear}) — ${input.hall} — ${input.inventor}. ${input.summary} ${input.details}`;
  const { embedding, usedGemini } = await generateEmbedding768(fullText);

  const { exhibit, storageMode } = await insertExhibit(
    {
      slug,
      title: input.title,
      year: safeYear,
      era,
      hall: input.hall,
      inventor: input.inventor,
      summary: input.summary,
      details: input.details,
      source_url: input.source_url ?? "",
      image_url: input.image_url ?? "",
      impact_score:
        input.impact_score === undefined ? 80 : input.impact_score,
      trust_status:
        input.trust_status ?? (safeYear <= 2026 ? "verified" : "uncertain"),
    },
    embedding
  );

  return { exhibit, storageMode, usedGeminiEmbedding: usedGemini };
}

export async function answerMuseumQuestionWithRag(question: string): Promise<{
  answer: string;
  sources: Exhibit[];
  backend: "supabase-pgvector" | "memory-cosine";
  usedGemini: boolean;
}> {
  const { matches, backend } = await retrieveRelevantExhibits(question, 4);

  const contextBlock = matches
    .map(
      (m, i) =>
        `[${i + 1}] ${m.title} (${m.year}, salle "${m.hall}", statut: ${m.trust_status}) — ${m.summary} | Détails: ${m.details}`
    )
    .join("\n");

  const { data, usedGemini } = await generateGeminiJson<{ answer: string }>(
    "Tu es le guide conservateur du Musée des Réussites de l'Humanité (2006-2046). Réponds uniquement en t'appuyant sur les extraits du catalogue fournis, en citant les titres et années entre crochets [1], [2]. Signale clairement quand une œuvre relève d'un souvenir incertain de 2027-2046. Réponds en JSON strict: {\"answer\": \"...\"}.",
    `Question du visiteur : ${question}\n\nExtraits récupérés par le RAG :\n${contextBlock}`
  );

  if (data?.answer) {
    return { answer: data.answer, sources: matches, backend, usedGemini };
  }

  // Fallback déterministe RAG si pas de clé Gemini
  const fallbackLines = matches
    .map(
      (m, i) =>
        `[${i + 1}] **${m.title}** (${m.year}, ${m.hall}) : ${m.summary} *(statut : ${
          m.trust_status === "verified" ? "vérifié" : "souvenir 2046 à confirmer"
        })*`
    )
    .join("\n");

  return {
    answer: `Voici les œuvres les plus pertinentes trouvées dans le catalogue RAG pour « ${question} » :\n${fallbackLines}`,
    sources: matches,
    backend,
    usedGemini: false,
  };
}
