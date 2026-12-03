-- Migration v4 (sans perte de données) pour intégrer Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx
-- À exécuter dans Supabase -> SQL Editor avant supabase/seed_corpus_v4.sql

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS expositions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  theme TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Permanente',
  description TEXT NOT NULL,
  period_covered TEXT NOT NULL DEFAULT '2006 – 2046',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS excel_id TEXT;
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS exposition_id TEXT REFERENCES expositions(id) ON DELETE SET NULL;
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS country TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS status_label TEXT DEFAULT 'Réel';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS why_success TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS fun_fact TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS keywords TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS wikipedia_url TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS image_url TEXT DEFAULT '';
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS doc_ids TEXT[] DEFAULT '{}';

CREATE UNIQUE INDEX IF NOT EXISTS exhibits_excel_id_uidx ON exhibits (excel_id) WHERE excel_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS exhibits_exposition_idx ON exhibits (exposition_id);
CREATE INDEX IF NOT EXISTS exhibits_year_idx ON exhibits (year);

ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS excel_id TEXT;
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS author TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS published_at TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS doc_type TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'FR';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS keywords TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS reliability TEXT DEFAULT 'A';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS source_nature TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS reuse_rights TEXT DEFAULT '';
ALTER TABLE museum_documents ADD COLUMN IF NOT EXISTS pdf_filename TEXT DEFAULT '';

CREATE UNIQUE INDEX IF NOT EXISTS museum_documents_excel_id_uidx ON museum_documents (excel_id) WHERE excel_id IS NOT NULL;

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
