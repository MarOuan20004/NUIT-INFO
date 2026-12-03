import { generateEmbedding768, generateGeminiJson } from "./gemini";
import { withResolvedImage } from "./images";
import {
  getMemoryDocumentsWithVectors,
  getMemoryExhibitsWithVectors,
  getMemoryRagExcerptsWithVectors,
  getSupabaseClient,
  insertDocument,
  insertExhibit,
  listExhibits,
} from "./store";
import type { Era, Exhibit, MuseumDocument, TrustStatus } from "./types";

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
      return withResolvedImage({
        ...rest,
        similarity: Number(similarity.toFixed(3)),
      });
    })
    .sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0))
    .slice(0, limit);

  return {
    matches: scored,
    usedGeminiEmbedding: usedGemini,
    backend: "memory-cosine",
  };
}

export async function retrieveRelevantDocuments(
  query: string,
  limit = 4
): Promise<MuseumDocument[]> {
  const { embedding } = await generateEmbedding768(query);
  const supabase = getSupabaseClient();
  const collected: MuseumDocument[] = [];

  if (supabase) {
    const [{ data, error }, { data: rxData, error: rxError }] = await Promise.all([
      supabase.rpc("match_documents", {
        query_embedding: embedding,
        match_threshold: 0.12,
        match_count: limit,
      }),
      supabase.rpc("match_rag_excerpts", {
        query_embedding: embedding,
        match_threshold: 0.12,
        match_count: limit,
      }),
    ]);

    if (!error && Array.isArray(data)) {
      collected.push(...(data as MuseumDocument[]));
    }
    if (!rxError && Array.isArray(rxData)) {
      for (const rx of rxData as Array<{
        id: string;
        excel_object_id: string;
        excel_doc_id: string;
        info_type: string;
        content: string;
        similarity: number;
      }>) {
        collected.push({
          id: `rx-${rx.id}`,
          title: `Extrait ${rx.id} (${rx.info_type}) · ${rx.excel_object_id}`,
          category: rx.info_type,
          year: 2026,
          source: rx.excel_doc_id || "Extraits_RAG",
          content: rx.content,
          added_by: "Corpus v4",
          similarity: rx.similarity,
          created_at: new Date().toISOString(),
        });
      }
    }
    if (collected.length > 0) {
      return collected
        .sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0))
        .slice(0, limit);
    }
  }

  const memDocs = getMemoryDocumentsWithVectors().map((doc) => {
    const cos = cosineSimilarity(embedding, doc.embedding);
    const lex = lexicalOverlap(
      query,
      `${doc.title} ${doc.category} ${doc.source} ${doc.content}`
    );
    const similarity = Math.min(0.99, Math.max(0, cos * 0.6 + lex * 0.4));
    const { embedding: _e, ...rest } = doc;
    void _e;
    return { ...rest, similarity: Number(similarity.toFixed(3)) };
  });

  const memExcerpts = getMemoryRagExcerptsWithVectors().map((rx) => {
    const cos = cosineSimilarity(embedding, rx.embedding);
    const lex = lexicalOverlap(
      query,
      `${rx.excel_object_id} ${rx.info_type} ${rx.content}`
    );
    const similarity = Math.min(0.99, Math.max(0, cos * 0.55 + lex * 0.45));
    return {
      id: `rx-${rx.id}`,
      title: `Extrait ${rx.id} (${rx.info_type}) · ${rx.excel_object_id}`,
      category: rx.info_type,
      year: 2026,
      source: rx.excel_doc_id || "Extraits_RAG",
      content: rx.content,
      added_by: "Corpus v4",
      similarity: Number(similarity.toFixed(3)),
      created_at: "2026-12-03T18:00:00.000Z",
    } satisfies MuseumDocument;
  });

  return [...memDocs, ...memExcerpts]
    .filter((d) => (d.similarity ?? 0) >= 0.15)
    .sort((a, b) => (b.similarity ?? 0) - (a.similarity ?? 0))
    .slice(0, limit);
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
        input.impact_score === undefined ? 85 : input.impact_score,
      trust_status:
        input.trust_status ?? (safeYear <= 2026 ? "verified" : "uncertain"),
    },
    embedding
  );

  return { exhibit, storageMode, usedGeminiEmbedding: usedGemini };
}

export async function ingestDocumentToRag(input: {
  title: string;
  category: string;
  year: number;
  source: string;
  content: string;
  added_by?: string;
}): Promise<{
  document: MuseumDocument;
  storageMode: "supabase" | "memory";
  usedGeminiEmbedding: boolean;
}> {
  const safeYear = Math.min(2046, Math.max(2006, Math.round(input.year)));
  const fullText = `${input.title} (${safeYear}, ${input.category}, ${input.source})\n${input.content}`;
  const { embedding, usedGemini } = await generateEmbedding768(fullText);

  const { document, storageMode } = await insertDocument(
    {
      title: input.title,
      category: input.category,
      year: safeYear,
      source: input.source,
      content: input.content,
      added_by: input.added_by ?? "Administrateur",
    },
    embedding
  );

  return { document, storageMode, usedGeminiEmbedding: usedGemini };
}

export async function answerMuseumQuestionWithRag(question: string): Promise<{
  answer: string;
  sources: Exhibit[];
  documentSources: MuseumDocument[];
  backend: "supabase-pgvector" | "memory-cosine";
  usedGemini: boolean;
}> {
  const [{ matches, backend }, documentSources] = await Promise.all([
    retrieveRelevantExhibits(question, 4),
    retrieveRelevantDocuments(question, 2),
  ]);

  const exhibitContext = matches
    .map(
      (m, i) =>
        `[${i + 1}] ${m.title} (${m.year}, pôle "${m.hall}", statut: ${m.trust_status}) — ${m.summary} | Détails: ${m.details}`
    )
    .join("\n");

  const docContext = documentSources
    .map(
      (d, i) =>
        `[Doc ${i + 1}] ${d.title} (${d.year}, source: ${d.source}) — ${d.content}`
    )
    .join("\n");

  const { data, usedGemini } = await generateGeminiJson<{ answer: string }>(
    "Tu es le guide conservateur du Musée des Réussites de l'Humanité (2006-2046). Réponds de manière concise et précise en t'appuyant sur les œuvres [1], [2]... et les archives documentaires [Doc 1] fournies. Signale clairement quand une archive relève d'un souvenir prospectif de 2027-2046. Réponds en JSON strict: {\"answer\": \"...\"}.",
    `Question du visiteur : ${question}\n\nŒuvres récupérées par RAG :\n${exhibitContext}\n\nArchives documentaires Admin :\n${docContext || "(aucun document supplémentaire)"}`
  );

  if (data?.answer) {
    return {
      answer: data.answer,
      sources: matches,
      documentSources,
      backend,
      usedGemini,
    };
  }

  const fallbackLines = matches
    .map(
      (m, i) =>
        `[${i + 1}] ${m.title} (${m.year}, ${m.hall}) — ${m.summary}`
    )
    .join("\n");
  const docNote =
    documentSources.length > 0
      ? `\nArchives documentaires liées : ${documentSources.map((d) => `${d.title} (${d.year})`).join(" ; ")}.`
      : "";

  return {
    answer: `Voici les archives les plus pertinentes trouvées par le RAG pour « ${question} » :\n${fallbackLines}${docNote}`,
    sources: matches,
    documentSources,
    backend,
    usedGemini: false,
  };
}
