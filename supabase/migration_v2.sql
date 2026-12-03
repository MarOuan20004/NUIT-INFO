-- Migration v2 (sans perte de données) pour une base Supabase déjà initialisée en v1
-- À exécuter dans Supabase -> SQL Editor -> New blank query -> Run

-- 1. Ajouter la colonne image_url sur exhibits
ALTER TABLE exhibits ADD COLUMN IF NOT EXISTS image_url TEXT DEFAULT '';

-- 2. Nettoyer les anciennes données liées aux défis abandonnés
DELETE FROM exhibits WHERE slug = 'alphafold-repliement-proteines-doublon';
UPDATE exhibits
SET impact_score = 86
WHERE slug = 'reseau-micro-hydraulique-urbain-2039' AND impact_score IS NULL;

-- 3. Associer les images locales haute qualité aux œuvres existantes
UPDATE exhibits SET image_url = '/images/exhibits/crispr-2012.webp' WHERE slug = 'crispr-cas9-2012';
UPDATE exhibits SET image_url = '/images/exhibits/alphafold-2020.webp' WHERE slug = 'alphafold-repliement-proteines-2020';
UPDATE exhibits SET image_url = '/images/exhibits/lepine-2019.webp' WHERE slug = 'concours-lepine-dessalement-solaire';
UPDATE exhibits SET image_url = '/images/exhibits/wasm-2017.webp' WHERE slug = 'webassembly-standard-ouvert-2017';
UPDATE exhibits SET image_url = '/images/exhibits/perovskite-2023.webp' WHERE slug = 'cellules-tandem-perovskite-silicium';
UPDATE exhibits SET image_url = '/images/exhibits/mycelium-2031.webp' WHERE slug = 'beton-vivant-mycelium-auto-cicatrisant-2031';
UPDATE exhibits SET image_url = '/images/exhibits/opensign-2034.webp' WHERE slug = 'lunettes-traduction-langue-signes-locale-2034';
UPDATE exhibits SET image_url = '/images/exhibits/hydrocite-2039.webp' WHERE slug = 'reseau-micro-hydraulique-urbain-2039';
UPDATE exhibits SET image_url = '/images/exhibits/corail-2042.webp' WHERE slug = 'recifs-imprimes-symbiose-thermique-2042';

-- 4. Supprimer les anciennes tables des défis abandonnés
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS casino_sessions;

-- 5. Mettre à jour la fonction RPC match_exhibits pour retourner image_url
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
