import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SEED_AUDIT_LOGS, SEED_EXHIBITS } from "./seed-data";
import { deterministicEmbedding768, generateEmbedding768 } from "./gemini";
import type { AuditLog, CasinoSession, Exhibit } from "./types";

interface InMemoryStore {
  exhibits: Array<Exhibit & { embedding: number[] }>;
  auditLogs: AuditLog[];
  casinoSessions: Map<string, CasinoSession>;
  supabaseSeeded: boolean;
}

const globalForStore = globalThis as unknown as {
  __museeStore?: InMemoryStore;
};

function getInMemoryStore(): InMemoryStore {
  if (!globalForStore.__museeStore) {
    globalForStore.__museeStore = {
      exhibits: SEED_EXHIBITS.map((ex) => ({
        ...ex,
        created_at: ex.created_at ?? new Date().toISOString(),
        embedding: deterministicEmbedding768(
          `${ex.title} ${ex.hall} ${ex.inventor} ${ex.summary} ${ex.details}`
        ),
      })),
      auditLogs: [...SEED_AUDIT_LOGS],
      casinoSessions: new Map<string, CasinoSession>(),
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

async function ensureSupabaseSeeded(supabase: SupabaseClient): Promise<void> {
  const mem = getInMemoryStore();
  if (mem.supabaseSeeded) return;

  const { count, error } = await supabase
    .from("exhibits")
    .select("*", { count: "exact", head: true });

  if (error) {
    return;
  }

  if ((count ?? 0) === 0) {
    const rows = await Promise.all(
      SEED_EXHIBITS.map(async (ex) => {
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
          impact_score: ex.impact_score,
          trust_status: ex.trust_status,
          is_duplicate_anomaly: Boolean(ex.is_duplicate_anomaly),
          embedding,
        };
      })
    );
    await supabase.from("exhibits").upsert(rows, { onConflict: "slug" });

    const { count: auditCount } = await supabase
      .from("audit_logs")
      .select("*", { count: "exact", head: true });
    if ((auditCount ?? 0) === 0) {
      await supabase.from("audit_logs").insert(
        SEED_AUDIT_LOGS.map((a) => ({
          exhibit_id: a.exhibit_id,
          exhibit_title: a.exhibit_title,
          anomaly_type: a.anomaly_type,
          initial_metric: a.initial_metric,
          corrected_metric: a.corrected_metric,
          decision: a.decision,
          reason: a.reason,
          reviewer: a.reviewer,
        }))
      );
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
    const { data, error } = await supabase
      .from("exhibits")
      .select(
        "id, slug, title, year, era, hall, inventor, summary, details, source_url, impact_score, trust_status, is_duplicate_anomaly, created_at"
      )
      .order("year", { ascending: true });

    if (!error && data) {
      return { exhibits: data as Exhibit[], storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  return {
    exhibits: mem.exhibits.map(({ embedding: _e, ...rest }) => {
      void _e;
      return rest;
    }),
    storageMode: "memory",
  };
}

export async function insertExhibit(
  input: Omit<Exhibit, "id" | "created_at">,
  embedding: number[]
): Promise<{ exhibit: Exhibit; storageMode: "supabase" | "memory" }> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);
    const { data, error } = await supabase
      .from("exhibits")
      .insert({
        slug: input.slug,
        title: input.title,
        year: input.year,
        era: input.era,
        hall: input.hall,
        inventor: input.inventor,
        summary: input.summary,
        details: input.details,
        source_url: input.source_url ?? "",
        impact_score: input.impact_score,
        trust_status: input.trust_status,
        is_duplicate_anomaly: Boolean(input.is_duplicate_anomaly),
        embedding,
      })
      .select(
        "id, slug, title, year, era, hall, inventor, summary, details, source_url, impact_score, trust_status, is_duplicate_anomaly, created_at"
      )
      .single();

    if (!error && data) {
      return { exhibit: data as Exhibit, storageMode: "supabase" };
    }
  }

  const mem = getInMemoryStore();
  const created: Exhibit & { embedding: number[] } = {
    ...input,
    id: `exh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    created_at: new Date().toISOString(),
    embedding,
  };
  mem.exhibits.push(created);
  const { embedding: _e, ...rest } = created;
  void _e;
  return { exhibit: rest, storageMode: "memory" };
}

export function getMemoryExhibitsWithVectors(): Array<
  Exhibit & { embedding: number[] }
> {
  return getInMemoryStore().exhibits;
}

export async function listAuditLogs(): Promise<AuditLog[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseSeeded(supabase);
    const { data, error } = await supabase
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30);

    if (!error && data) {
      return data as AuditLog[];
    }
  }

  return [...getInMemoryStore().auditLogs].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function insertAuditLog(
  log: Omit<AuditLog, "id" | "created_at">
): Promise<AuditLog> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("audit_logs")
      .insert(log)
      .select("*")
      .single();
    if (!error && data) {
      return data as AuditLog;
    }
  }

  const created: AuditLog = {
    ...log,
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    created_at: new Date().toISOString(),
  };
  getInMemoryStore().auditLogs.unshift(created);
  return created;
}

export async function getOrCreateCasinoSession(
  sessionId: string
): Promise<CasinoSession> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("casino_sessions")
      .select("*")
      .eq("session_id", sessionId)
      .maybeSingle();

    if (!error && data) {
      return data as CasinoSession;
    }

    const fresh = {
      session_id: sessionId,
      player_name: "Voyageur 2046",
      tokens: 100,
      wins: 0,
      losses: 0,
      unlocked_cards: [],
    };
    const { data: inserted } = await supabase
      .from("casino_sessions")
      .insert(fresh)
      .select("*")
      .single();
    if (inserted) return inserted as CasinoSession;
  }

  const mem = getInMemoryStore();
  const existing = mem.casinoSessions.get(sessionId);
  if (existing) return existing;

  const created: CasinoSession = {
    session_id: sessionId,
    player_name: "Voyageur 2046",
    tokens: 100,
    wins: 0,
    losses: 0,
    unlocked_cards: [],
    updated_at: new Date().toISOString(),
  };
  mem.casinoSessions.set(sessionId, created);
  return created;
}

export async function saveCasinoSession(
  session: CasinoSession
): Promise<CasinoSession> {
  const updated = { ...session, updated_at: new Date().toISOString() };
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("casino_sessions")
      .upsert(updated, { onConflict: "session_id" })
      .select("*")
      .single();
    if (!error && data) return data as CasinoSession;
  }

  getInMemoryStore().casinoSessions.set(session.session_id, updated);
  return updated;
}
