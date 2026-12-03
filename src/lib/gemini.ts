const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";

export function hasGeminiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

/**
 * Génère un vecteur normalisé déterministe de dimension 768 à partir de n-grammes de mots/caractères.
 * Sert de mode dégradé sans appel réseau si GEMINI_API_KEY est absent ou indisponible.
 */
export function deterministicEmbedding768(text: string): number[] {
  const vec = new Array<number>(768).fill(0);
  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");

  const tokens = normalized.split(/\s+/).filter((t) => t.length >= 2);
  for (const token of tokens) {
    // Word unigram + character trigrams
    const features = [token];
    for (let i = 0; i <= token.length - 3; i++) {
      features.push(token.slice(i, i + 3));
    }
    for (const feat of features) {
      let h1 = 2166136261;
      let h2 = 0x811c9dc5;
      for (let i = 0; i < feat.length; i++) {
        h1 ^= feat.charCodeAt(i);
        h1 = Math.imul(h1, 16777619);
        h2 ^= feat.charCodeAt(i) + i;
        h2 = Math.imul(h2, 16777619);
      }
      const idx = Math.abs(h1) % 768;
      const sign = (h2 & 1) === 0 ? 1 : -1;
      vec[idx] += sign;
    }
  }

  let norm = 0;
  for (let i = 0; i < vec.length; i++) {
    norm += vec[i] * vec[i];
  }
  norm = Math.sqrt(norm) || 1;
  for (let i = 0; i < vec.length; i++) {
    vec[i] = vec[i] / norm;
  }
  return vec;
}

export async function generateEmbedding768(text: string): Promise<{
  embedding: number[];
  usedGemini: boolean;
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { embedding: deterministicEmbedding768(text), usedGemini: false };
  }

  const models = ["text-embedding-004", "gemini-embedding-001"];
  for (const model of models) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const body: Record<string, unknown> = {
        content: { parts: [{ text: text.slice(0, 4000) }] },
      };
      if (model === "gemini-embedding-001") {
        body.outputDimensionality = 768;
      }

      const res = await fetch(
        `${GEMINI_BASE}/models/${model}:embedContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: controller.signal,
        }
      );
      clearTimeout(timeout);

      if (!res.ok) continue;
      const data = (await res.json()) as {
        embedding?: { values?: number[] };
      };
      const values = data.embedding?.values;
      if (Array.isArray(values) && values.length === 768) {
        return { embedding: values, usedGemini: true };
      }
    } catch {
      // Try next model or fallback
    }
  }

  return { embedding: deterministicEmbedding768(text), usedGemini: false };
}

export async function generateGeminiJson<T>(
  systemPrompt: string,
  userPrompt: string
): Promise<{ data: T | null; usedGemini: boolean }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { data: null, usedGemini: false };
  }

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  for (const model of models) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 14000);
      const res = await fetch(
        `${GEMINI_BASE}/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.3,
              responseMimeType: "application/json",
            },
          }),
          signal: controller.signal,
        }
      );
      clearTimeout(timeout);

      if (!res.ok) continue;
      const payload = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;

      const parsed = JSON.parse(rawText) as T;
      return { data: parsed, usedGemini: true };
    } catch {
      // Fallback to next model or deterministic mode
    }
  }

  return { data: null, usedGemini: false };
}
