-- Schéma v2 pour Le Musée des Réussites de l'Humanité (2006–2046)
-- À exécuter pour une installation neuve dans Supabase -> SQL Editor

-- 1. Activer l'extension pgvector pour le RAG sémantique
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Table principale des œuvres / inventions du Musée
CREATE TABLE IF NOT EXISTS exhibits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 2006 AND year <= 2046),
  era TEXT NOT NULL CHECK (era IN ('2006-2026', '2027-2046')),
  hall TEXT NOT NULL,
  inventor TEXT NOT NULL,
  summary TEXT NOT NULL,
  details TEXT NOT NULL,
  source_url TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  impact_score INTEGER CHECK (impact_score >= 0 AND impact_score <= 100),
  trust_status TEXT NOT NULL DEFAULT 'verified' CHECK (trust_status IN ('verified', 'uncertain', 'intox')),
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index vectoriel pour accélérer le RAG (HNSW cosinus)
CREATE INDEX IF NOT EXISTS exhibits_embedding_idx
  ON exhibits USING hnsw (embedding vector_cosine_ops);

-- 3. Fonction RPC pour la recherche sémantique RAG (cosine similarity)
CREATE OR REPLACE FUNCTION match_exhibits (
  query_embedding vector(768),
  match_threshold FLOAT DEFAULT 0.2,
  match_count INT DEFAULT 5
)
RETURNS TABLE (
  id UUID,
  slug TEXT,
  title TEXT,
  year INT,
  era TEXT,
  hall TEXT,
  inventor TEXT,
  summary TEXT,
  details TEXT,
  source_url TEXT,
  image_url TEXT,
  impact_score INT,
  trust_status TEXT,
  similarity FLOAT
)
LANGUAGE sql STABLE
AS $$
  SELECT
    e.id,
    e.slug,
    e.title,
    e.year,
    e.era,
    e.hall,
    e.inventor,
    e.summary,
    e.details,
    e.source_url,
    e.image_url,
    e.impact_score,
    e.trust_status,
    1 - (e.embedding <=> query_embedding) AS similarity
  FROM exhibits e
  WHERE e.embedding IS NOT NULL
    AND 1 - (e.embedding <=> query_embedding) > match_threshold
  ORDER BY e.embedding <=> query_embedding
  LIMIT match_count;
$$;
