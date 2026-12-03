-- Schéma complet pour Le Musée des Réussites de l'Humanité (2006–2046)
-- À exécuter dans Supabase -> SQL Editor -> New Query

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
  impact_score INTEGER CHECK (impact_score >= 0 AND impact_score <= 100),
  trust_status TEXT NOT NULL DEFAULT 'verified' CHECK (trust_status IN ('verified', 'uncertain', 'intox')),
  is_duplicate_anomaly BOOLEAN NOT NULL DEFAULT FALSE,
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index vectoriel pour accélérer le RAG (ivfflat ou hnsw)
CREATE INDEX IF NOT EXISTS exhibits_embedding_idx
  ON exhibits USING hnsw (embedding vector_cosine_ops);

-- 3. Table d'audit Data Detective (traçabilité des décisions utilisateur)
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibit_id TEXT NOT NULL,
  exhibit_title TEXT NOT NULL,
  anomaly_type TEXT NOT NULL,
  initial_metric NUMERIC NOT NULL,
  corrected_metric NUMERIC NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('accepted', 'flagged')),
  reason TEXT NOT NULL,
  reviewer TEXT NOT NULL DEFAULT 'Visiteur',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Table des sessions Casino All-In (CGI — zéro argent réel)
CREATE TABLE IF NOT EXISTS casino_sessions (
  session_id TEXT PRIMARY KEY,
  player_name TEXT NOT NULL DEFAULT 'Voyageur 2046',
  tokens INTEGER NOT NULL DEFAULT 100,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  unlocked_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Fonction RPC pour la recherche sémantique RAG (cosine similarity)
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
  impact_score INT,
  trust_status TEXT,
  is_duplicate_anomaly BOOLEAN,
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
    e.impact_score,
    e.trust_status,
    e.is_duplicate_anomaly,
    1 - (e.embedding <=> query_embedding) AS similarity
  FROM exhibits e
  WHERE e.embedding IS NOT NULL
    AND 1 - (e.embedding <=> query_embedding) > match_threshold
  ORDER BY e.embedding <=> query_embedding
  LIMIT match_count;
$$;
