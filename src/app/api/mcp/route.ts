import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { runDocAgentPipeline } from "@/lib/doc-agent";
import { analyzeInfoIntox } from "@/lib/info-intox";
import { ingestExhibitToRag, retrieveRelevantExhibits } from "@/lib/rag";

export const maxDuration = 60;

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /system\s*:\s*you\s+are/i,
  /<\s*script\b/i,
  /drop\s+table\b/i,
];

function detectPromptInjection(input: string): boolean {
  return INJECTION_PATTERNS.some((rx) => rx.test(input));
}

function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

function createMuseumMcpServer(): McpServer {
  const server = new McpServer({
    name: "musee-reussites-humanite-2006-2046",
    version: "1.0.0",
  });

  // Tool 1 (Lecture + RAG)
  server.registerTool(
    "search_museum_rag",
    {
      title: "Recherche sémantique RAG dans le Musée",
      description:
        "Interroge le catalogue vectoriel (2006–2046) du Musée des Réussites de l'Humanité par similarité sémantique (pgvector / fallback cosinus) pour retrouver des inventions, années, salles et statuts de fiabilité.",
      inputSchema: {
        query: z
          .string()
          .min(2)
          .max(300)
          .describe("Sujet, mot-clé ou question sur les inventions 2006–2046"),
        limit: z
          .number()
          .int()
          .min(1)
          .max(10)
          .optional()
          .describe("Nombre maximum de résultats (défaut: 4)"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query, limit }) => {
      if (detectPromptInjection(query)) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Requête bloquée par la protection anti-injection de prompt.",
            },
          ],
        };
      }

      const res = await retrieveRelevantExhibits(
        sanitizeText(query),
        limit ?? 4
      );
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                backend: res.backend,
                count: res.matches.length,
                exhibits: res.matches.map((m) => ({
                  title: m.title,
                  year: m.year,
                  hall: m.hall,
                  inventor: m.inventor,
                  trust_status: m.trust_status,
                  impact_score: m.impact_score,
                  image_url: m.image_url,
                  similarity: m.similarity,
                  summary: m.summary,
                })),
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Tool 2 (Analyse Maths + IA Info ou Intox)
  server.registerTool(
    "verify_claim_info_intox",
    {
      title: "Évaluation Info ou Intox (Maths + IA)",
      description:
        "Évalue la fiabilité d'une affirmation ou d'une fiche d'invention selon 5 critères mathématiques explicables + corroboration RAG, et expose explicitement l'intervalle d'incertitude.",
      inputSchema: {
        text: z
          .string()
          .min(15)
          .max(4000)
          .describe("Texte ou affirmation scientifique à analyser"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ text }) => {
      if (detectPromptInjection(text)) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Texte rejeté par le filtre de sécurité anti-injection.",
            },
          ],
        };
      }
      const analysis = await analyzeInfoIntox(sanitizeText(text));
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(analysis, null, 2),
          },
        ],
      };
    }
  );

  // Tool 3 (Pipeline Multi-Agents DocAgent)
  server.registerTool(
    "restore_memory_docagent",
    {
      title: "Restauration documentaire multi-agents (DocAgent)",
      description:
        "Transforme des notes brutes ou un souvenir fragmentaire de 2046 en fiche muséale structurée via 4 agents (Analyseur, Chercheur RAG, Vérificateur, Rédacteur), avec liste des incohérences et synthèse Markdown.",
      inputSchema: {
        rawText: z
          .string()
          .min(15)
          .max(5000)
          .describe("Notes brutes ou brouillon d'invention à structurer"),
        instruction: z
          .string()
          .max(300)
          .optional()
          .describe("Consigne de reformulation ou d'accentuation"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ rawText, instruction }) => {
      if (detectPromptInjection(rawText)) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Contenu rejeté par le filtre anti-injection de prompt.",
            },
          ],
        };
      }
      const result = await runDocAgentPipeline(
        sanitizeText(rawText),
        instruction ? sanitizeText(instruction) : undefined
      );
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );

  // Tool 4 (Action mutante sécurisée avec garde-fou confirm=true)
  server.registerTool(
    "publish_museum_exhibit",
    {
      title: "Publier une nouvelle œuvre dans le Musée (Action)",
      description:
        "Ajoute une nouvelle invention validée (2006–2046) dans la base de données du Musée ET l'indexe immédiatement dans le moteur RAG. Par sécurité, requiert confirm=true (sinon renvoie un aperçu sans écrire).",
      inputSchema: {
        title: z.string().min(3).max(140).describe("Titre de l'invention"),
        year: z.number().int().min(2006).max(2046).describe("Année (2006–2046)"),
        hall: z
          .string()
          .min(2)
          .max(80)
          .describe(
            "Salle thématique (ex: IA & Sciences, Climat & Énergie, Santé & Vivant, Concours Lépine & Hasards Heureux, Accessibilité & Lien Social)"
          ),
        inventor: z.string().min(2).max(120).describe("Inventeur ou collectif"),
        summary: z.string().min(10).max(400).describe("Résumé court (1-2 phrases)"),
        details: z.string().min(15).max(3000).describe("Notice détaillée"),
        image_url: z
          .string()
          .max(400)
          .optional()
          .describe("URL ou chemin local d'image optionnel (/images/... ou https://...)"),
        confirm: z
          .boolean()
          .describe(
            "Garde-fou obligatoire : passer true pour confirmer l'écriture en base de données."
          ),
      },
      annotations: { destructiveHint: false, idempotentHint: false },
    },
    async ({
      title,
      year,
      hall,
      inventor,
      summary,
      details,
      image_url,
      confirm,
    }) => {
      const combined = `${title} ${summary} ${details}`;
      if (detectPromptInjection(combined)) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Publication refusée : motif suspect détecté (anti-injection).",
            },
          ],
        };
      }

      if (!confirm) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  status: "confirmation_required",
                  message:
                    "Action sensible en attente de validation : rappelez publish_museum_exhibit avec confirm=true pour écrire en base et indexer dans le RAG.",
                  preview: { title, year, hall, inventor, summary },
                },
                null,
                2
              ),
            },
          ],
        };
      }

      const created = await ingestExhibitToRag({
        title: sanitizeText(title),
        year,
        hall: sanitizeText(hall),
        inventor: sanitizeText(inventor),
        summary: sanitizeText(summary),
        details: sanitizeText(details),
        image_url: image_url ? sanitizeText(image_url) : undefined,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                status: "published_and_indexed",
                storageMode: created.storageMode,
                exhibit: created.exhibit,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  return server;
}

function checkOptionalMcpAuth(request: Request): Response | null {
  const requiredToken = process.env.MCP_API_TOKEN?.trim();
  if (!requiredToken) return null;
  const authHeader = request.headers.get("authorization") || "";
  if (authHeader !== `Bearer ${requiredToken}`) {
    return new Response(
      JSON.stringify({ error: "Unauthorized: invalid MCP Bearer token" }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }
  return null;
}

async function handleMcpRequest(request: Request): Promise<Response> {
  const authError = checkOptionalMcpAuth(request);
  if (authError) return authError;

  const server = createMuseumMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  try {
    await server.connect(transport);
    return await transport.handleRequest(request);
  } finally {
    await transport.close().catch(() => undefined);
    await server.close().catch(() => undefined);
  }
}

export async function POST(request: Request): Promise<Response> {
  return handleMcpRequest(request);
}

export async function GET(request: Request): Promise<Response> {
  const accept = request.headers.get("accept") || "";
  if (!accept.includes("text/event-stream")) {
    return new Response(
      JSON.stringify({
        name: "Musée des Réussites de l'Humanité (2006–2046) — Serveur MCP",
        transport: "Streamable HTTP (JSON-RPC via POST /api/mcp)",
        tools: [
          "search_museum_rag",
          "verify_claim_info_intox",
          "restore_memory_docagent",
          "publish_museum_exhibit",
        ],
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
  return handleMcpRequest(request);
}

export async function DELETE(request: Request): Promise<Response> {
  return handleMcpRequest(request);
}
