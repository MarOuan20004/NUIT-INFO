import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SEED_EXHIBITS } from "./seed-data";
import { deterministicEmbedding768, generateEmbedding768 } from "./gemini";
import { withResolvedImage } from "./images";
import type { Exhibit } from "./types";

interface InMemoryStore {
  exhibits: Array<Exhibit & { embedding: number[] }>;
  supabaseSeeded: boolean;
}

const globalForStore = globalThis as unknown as {
  __museeStore?: InMemoryStore;
};

function getInMemoryStore(): InMemoryStore {
  if (!globalForStore.__museeStore) {
    globalForStore.__museeStore = {
      exhibits: SEED_EXHIBITS.map((ex) => ({
        ...withResolvedImage(ex),
        created_at: ex.created_at ?? new Date().toISOString(),
        embedding: deterministicEmbedding768(
          `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`
        ),
      })),
      supabaseSeeded: false,
    };
  }
  return globalForStore.__museeStore;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim())
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

const SELECT_WITH_IMAGE =
  "id, slug, title, year, era, hall, inventor, summary, details, source_url, image_url, impact_score, trust_status, created_at";
const SELECT_LEGACY =
  "id, slug, title, year, era, hall, inventor, summary, details, source_url, impact_score, trust_status, created_at";

const LEGACY_REMOVED_SLUGS = new Set([
  "alphafold-repliement-proteines-doublon",
]);

async function ensureSupabaseSeeded(supabase: SupabaseClient): Promise<void> {
  const mem = getInMemoryStore();
  if (mem.supabaseSeeded) return;

  const { data: existingRows, error } = await supabase
    .from("exhibits")
    .select("slug");

  if (error) {
    return;
  }

  const existingSlugs = new Set(
    (existingRows ?? []).map((r: { slug: string }) => r.slug)
  );
  const missingSeeds = SEED_EXHIBITS.filter(
    (ex) => !existingSlugs.has(ex.slug)
  );

  if (missingSeeds.length > 0) {
    const rowsWithImage = await Promise.all(
      missingSeeds.map(async (ex) => {
        const { embedding } = await generateEmbedding768(
          `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`
        );
        return {
          slug: ex.slug,
          title: ex.title,
          year: ex.year,
          era: ex.era,
          hall: ex.hall,
          inventor: ex.inventor,
          summary: ex.summary,
          details: ex.details,
          source_url: ex.source_url ?? "",
          image_url: ex.image_url ?? "",
          impact_score: ex.impact_score,
          trust_status: ex.trust_status,
          embedding,
        };
      })
    );

    const { error: upsertErr } = await supabase
      .from("exhibits")
      .upsert(rowsWithImage, { onConflict: "slug" });

    // Si migration_v2.sql n'a pas encore ajouté la colonne image_url, réessayer sans image_url
    if (upsertErr && /image_url/i.test(upsertErr.message)) {
      const legacyRows = rowsWithImage.map(({ image_url: _img, ...rest }) => {
        void _img;
        return rest;
      });
      await supabase.from("exhibits").upsert(legacyRows, { onConflict: "slug" });
    }
  }

  mem.supabaseSeeded = true;
}

export async function listExhibits(): Promise<{
  exhibits: Exhibit[];
  storageMode: "supabase" | "memory";
}> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);

    let { data, error } = await supabase
      .from("exhibits")
      .select(SELECT_WITH_IMAGE)
      .order("year", { ascending: true });

    if (error && /image_url/i.test(error.message)) {
      const retry = await supabase
        .from("exhibits")
        .select(SELECT_LEGACY)
        .order("year", { ascending: true });
      data = retry.data as typeof data;
      error = retry.error;
    }

    if (!error && data) {
      const cleaned = (data as Exhibit[])
        .filter((item) => !LEGACY_REMOVED_SLUGS.has(item.slug))
        .map((item) => withResolvedImage(item));
      return { exhibits: cleaned, storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  return {
    exhibits: mem.exhibits
      .map(({ embedding: _e, ...rest }) => {
        void _e;
        return withResolvedImage(rest);
      })
      .sort((a, b) => a.year - b.year),
    storageMode: "memory",
  };
}

export async function insertExhibit(
  input: Omit<Exhibit, "id" | "created_at">,
  embedding: number[]
): Promise<{ exhibit: Exhibit; storageMode: "supabase" | "memory" }> {
  const resolvedInput = withResolvedImage(input);
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);

    const payloadWithImage = {
      slug: resolvedInput.slug,
      title: resolvedInput.title,
      year: resolvedInput.year,
      era: resolvedInput.era,
      hall: resolvedInput.hall,
      inventor: resolvedInput.inventor,
      summary: resolvedInput.summary,
      details: resolvedInput.details,
      source_url: resolvedInput.source_url ?? "",
      image_url: resolvedInput.image_url ?? "",
      impact_score: resolvedInput.impact_score,
      trust_status: resolvedInput.trust_status,
      embedding,
    };

    let { data, error } = await supabase
      .from("exhibits")
      .insert(payloadWithImage)
      .select(SELECT_WITH_IMAGE)
      .single();

    if (error && /image_url/i.test(error.message)) {
      const { image_url: _img, ...legacyPayload } = payloadWithImage;
      void _img;
      const retry = await supabase
        .from("exhibits")
        .insert(legacyPayload)
        .select(SELECT_LEGACY)
        .single();
      data = retry.data as typeof data;
      error = retry.error;
    }

    if (!error && data) {
      return {
        exhibit: withResolvedImage(data as Exhibit),
        storageMode: "supabase",
      };
    }
  }

  const mem = getInMemoryStore();
  const created: Exhibit & { embedding: number[] } = {
    ...resolvedInput,
    id: `exh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    created_at: new Date().toISOString(),
    embedding,
  };
  mem.exhibits.push(created);
  const { embedding: _e, ...rest } = created;
  void _e;
  return { exhibit: withResolvedImage(rest), storageMode: "memory" };
}

export function getMemoryExhibitsWithVectors(): Array<
  Exhibit & { embedding: number[] }
> {
  return getInMemoryStore().exhibits;
}
