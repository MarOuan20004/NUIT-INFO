-- Schéma v4 complet pour Le Musée des Réussites de l'Humanité (2006–2046)
-- Compatible avec Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx
-- À exécuter pour une installation neuve dans Supabase -> SQL Editor

-- 1. Extension pgvector pour le RAG sémantique
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Table des 9 salles / expositions thématiques
CREATE TABLE IF NOT EXISTS expositions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  theme TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Permanente',
  description TEXT NOT NULL,
  period_covered TEXT NOT NULL DEFAULT '2006 – 2046',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Table principale des œuvres / objets du Musée (119 objets du corpus + ajouts Admin)
CREATE TABLE IF NOT EXISTS exhibits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  excel_id TEXT UNIQUE,
  exposition_id TEXT REFERENCES expositions(id) ON DELETE SET NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 2006 AND year <= 2046),
  era TEXT NOT NULL CHECK (era IN ('2006-2026', '2027-2046')),
  hall TEXT NOT NULL,
  inventor TEXT NOT NULL,
  country TEXT DEFAULT '',
  status_label TEXT DEFAULT 'Réel',
  summary TEXT NOT NULL,
  details TEXT NOT NULL,
  why_success TEXT DEFAULT '',
  fun_fact TEXT DEFAULT '',
  keywords TEXT DEFAULT '',
  source_url TEXT DEFAULT '',
  wikipedia_url TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  doc_ids TEXT[] DEFAULT '{}',
  impact_score INTEGER CHECK (impact_score >= 0 AND impact_score <= 100),
  trust_status TEXT NOT NULL DEFAULT 'verified' CHECK (trust_status IN ('verified', 'uncertain', 'intox')),
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS exhibits_embedding_idx
  ON exhibits USING hnsw (embedding vector_cosine_ops);

CREATE INDEX IF NOT EXISTS exhibits_exposition_idx
  ON exhibits (exposition_id);

CREATE INDEX IF NOT EXISTS exhibits_year_idx
  ON exhibits (year);

-- 4. Fonction RPC pour la recherche sémantique RAG sur exhibits
DROP FUNCTION IF EXISTS match_exhibits(vector(768), FLOAT, INT);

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

-- 5. Table des archives documentaires (148 documents du corpus + ajouts Admin)
CREATE TABLE IF NOT EXISTS museum_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  excel_id TEXT UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Archive',
  year INTEGER NOT NULL CHECK (year >= 2006 AND year <= 2046),
  source TEXT NOT NULL DEFAULT '',
  author TEXT DEFAULT '',
  published_at TEXT DEFAULT '',
  doc_type TEXT DEFAULT '',
  language TEXT DEFAULT 'FR',
  keywords TEXT DEFAULT '',
  reliability TEXT DEFAULT 'A',
  source_nature TEXT DEFAULT '',
  reuse_rights TEXT DEFAULT '',
  pdf_filename TEXT DEFAULT '',
  content TEXT NOT NULL,
  added_by TEXT NOT NULL DEFAULT 'Corpus v4',
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS museum_documents_embedding_idx
  ON museum_documents USING hnsw (embedding vector_cosine_ops);

DROP FUNCTION IF EXISTS match_documents(vector(768), FLOAT, INT);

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

-- 6. Table des 310 extraits RAG atomiques (Extraits_RAG du corpus)
CREATE TABLE IF NOT EXISTS rag_excerpts (
  id TEXT PRIMARY KEY,
  exhibit_id UUID REFERENCES exhibits(id) ON DELETE SET NULL,
  excel_object_id TEXT NOT NULL,
  document_id UUID REFERENCES museum_documents(id) ON DELETE SET NULL,
  excel_doc_id TEXT DEFAULT '',
  info_type TEXT NOT NULL DEFAULT 'Fait',
  content TEXT NOT NULL,
  embedding vector(768),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS rag_excerpts_embedding_idx
  ON rag_excerpts USING hnsw (embedding vector_cosine_ops);

CREATE INDEX IF NOT EXISTS rag_excerpts_object_idx
  ON rag_excerpts (excel_object_id);

DROP FUNCTION IF EXISTS match_rag_excerpts(vector(768), FLOAT, INT);

CREATE OR REPLACE FUNCTION match_rag_excerpts (
  query_embedding vector(768),
  match_threshold FLOAT DEFAULT 0.15,
  match_count INT DEFAULT 6
)
RETURNS TABLE (
  id TEXT,
  excel_object_id TEXT,
  excel_doc_id TEXT,
  info_type TEXT,
  content TEXT,
  similarity FLOAT
)
LANGUAGE sql STABLE
AS $$
  SELECT
    r.id,
    r.excel_object_id,
    r.excel_doc_id,
    r.info_type,
    r.content,
    1 - (r.embedding <=> query_embedding) AS similarity
  FROM rag_excerpts r
  WHERE r.embedding IS NOT NULL
    AND 1 - (r.embedding <=> query_embedding) > match_threshold
  ORDER BY r.embedding <=> query_embedding
  LIMIT match_count;
$$;
