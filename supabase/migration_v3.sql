-- Migration v3 (sans perte) : ajoute la table museum_documents (archives Admin indexées dans le RAG)
-- À exécuter dans Supabase -> SQL Editor -> New blank query -> Run

CREATE TABLE IF NOT EXISTS museum_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Archive',
  year INTEGER NOT NULL CHECK (year >= 2006 AND year <= 2046),
  source TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  added_by TEXT NOT NULL DEFAULT 'Administrateur',
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS museum_documents_embedding_idx
  ON museum_documents USING hnsw (embedding vector_cosine_ops);

CREATE OR REPLACE FUNCTION match_documents (
  query_embedding vector(768),
  match_threshold FLOAT DEFAULT 0.15,
  match_count INT DEFAULT 3
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  category TEXT,
  year INT,
  source TEXT,
  content TEXT,
  added_by TEXT,
  created_at TIMESTAMPTZ,
  similarity FLOAT
)
LANGUAGE sql STABLE
AS $$
  SELECT
    d.id,
    d.title,
    d.category,
    d.year,
    d.source,
    d.content,
    d.added_by,
    d.created_at,
    1 - (d.embedding <=> query_embedding) AS similarity
  FROM museum_documents d
  WHERE d.embedding IS NOT NULL
    AND 1 - (d.embedding <=> query_embedding) > match_threshold
  ORDER BY d.embedding <=> query_embedding
  LIMIT match_count;
$$;
