"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Play, ShieldCheck } from "lucide-react";

const MCP_TOOLS = [
  {
    name: "search_museum_rag",
    kind: "Lecture RAG",
    description:
      "Recherche sémantique vectorielle dans le catalogue 2006–2046 (retourne années, titres, résumés, image_url et similarités).",
  },
  {
    name: "verify_claim_info_intox",
    kind: "Analyse Maths + IA",
    description:
      "Calcule le score de fiabilité pondéré à 5 critères, la marge d'incertitude et les zones incertaines d'un texte.",
  },
  {
    name: "restore_memory_docagent",
    kind: "Multi-Agents",
    description:
      "Orchestre les 4 agents DocAgent pour restructurer un souvenir brut et lister ses contradictions.",
  },
  {
    name: "publish_museum_exhibit",
    kind: "Action sécurisée",
    description:
      "Ajoute une nouvelle œuvre en base Supabase et l'indexe dans le RAG. Protégé par Zod, filtre anti-injection et garde-fou confirm: true.",
  },
];

export default function McpPage() {
  const [origin, setOrigin] = useState("https://votre-site.vercel.app");
  const [selectedTool, setSelectedTool] = useState("search_museum_rag");
  const [queryInput, setQueryInput] = useState("océans climat 2042");
  const [responseText, setResponseText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const mcpEndpoint = `${origin}/api/mcp`;
  const clientConfigSnippet = JSON.stringify(
    {
      mcpServers: {
        "musee-nuit-info-2026": {
          command: "npx",
          args: ["-y", "mcp-remote", mcpEndpoint],
        },
      },
    },
    null,
    2
  );

  async function handleCopyConfig() {
    try {
      await navigator.clipboard.writeText(clientConfigSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard optional
    }
  }

  async function runRpc(method: "tools/list" | "tools/call") {
    setLoading(true);
    setResponseText(null);
    try {
      const args =
        selectedTool === "search_museum_rag"
          ? { query: queryInput, limit: 3 }
          : selectedTool === "verify_claim_info_intox"
            ? {
                text: "En 2020 AlphaFold 2 a résolu le repliement des protéines avec une précision atomique (DOI: 10.1038/s41586-021-03819-2).",
              }
            : selectedTool === "restore_memory_docagent"
              ? {
                  rawText:
                    "titre: Micro-algues urbaines 2037\nDes panneaux a algues captent le CO2 sur les facades des ecoles.",
                }
              : {
                  title: "Tuiles piézoélectriques de métro",
                  year: 2033,
                  hall: "Climat & Énergie",
                  inventor: "Collectif Urbain",
                  summary:
                    "Conversion de l'énergie des pas des voyageurs en éclairage LED local.",
                  details:
                    "Test du garde-fou MCP : avec confirm=false, le serveur renvoie un aperçu sans écrire en base.",
                  confirm: false,
                };

      const payload =
        method === "tools/list"
          ? { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }
          : {
              jsonrpc: "2.0",
              id: 2,
              method: "tools/call",
              params: { name: selectedTool, arguments: args },
            };

      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      try {
        setResponseText(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        setResponseText(text);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      {/* En-tête éditorial */}
      <section className="border-b border-[#E3DDD2] pb-8 space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1B3B6F]">
          Défi Cyberg « IA qu&apos;à demander » · Streamable HTTP MCP
        </p>
        <h1 className="font-serif text-3xl font-normal tracking-tight text-[#141413] md:text-4xl">
          Serveur MCP du Musée
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5C5952]">
          Tout assistant compatible Model Context Protocol (Claude, Cursor,
          Copilot, MCP Inspector) peut interroger le catalogue RAG, vérifier une
          affirmation, restaurer un souvenir ou publier une œuvre via{" "}
          <code className="border border-[#E3DDD2] bg-white px-2 py-0.5 font-mono text-xs text-[#1B3B6F]">
            /api/mcp
          </code>
          .
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-12">
        {/* Liste des 4 tools + sécurité */}
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl text-[#141413]">
            Quatre tools exposés
          </h2>
          <div className="divide-y divide-[#E3DDD2] border border-[#E3DDD2] bg-white">
            {MCP_TOOLS.map((tool) => (
              <div key={tool.name} className="p-5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code className="font-mono text-xs font-semibold text-[#1B3B6F]">
                    {tool.name}
                  </code>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5952]">
                    {tool.kind}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#5C5952]">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 border-l-2 border-[#2D6A4F] bg-[#F5FBF7] p-4 text-xs text-[#2C2B28]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]"
              aria-hidden="true"
            />
            <span>
              Sécurité active : validation Zod stricte, blocage basique des
              injections de prompt, prévisualisation obligatoire avant écriture
              si <code className="font-mono">confirm=false</code>, et support
              optionnel de jeton Bearer (<code className="font-mono">MCP_API_TOKEN</code>).
            </span>
          </div>
        </div>

        {/* Testeur JSON-RPC + snippet client */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border border-[#E3DDD2] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#141413]">
              Console de test JSON-RPC
            </h2>

            <select
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value)}
              aria-label="Choisir un tool MCP à tester"
              className="w-full border border-[#D4CEC2] bg-[#FAF8F4] px-3 py-2.5 text-xs font-mono text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
            >
              <option value="search_museum_rag">
                search_museum_rag (Lecture RAG)
              </option>
              <option value="verify_claim_info_intox">
                verify_claim_info_intox (Maths + IA)
              </option>
              <option value="restore_memory_docagent">
                restore_memory_docagent (Multi-agents)
              </option>
              <option value="publish_museum_exhibit">
                publish_museum_exhibit (Action · garde-fou confirm=false)
              </option>
            </select>

            {selectedTool === "search_museum_rag" && (
              <input
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                aria-label="Requête de test RAG"
                className="w-full border border-[#D4CEC2] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
              />
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => void runRpc("tools/call")}
                className="inline-flex items-center gap-2 bg-[#1B3B6F] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#132C54] disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {loading ? "Appel MCP…" : "Exécuter tools/call"}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void runRpc("tools/list")}
                className="border border-[#D4CEC2] bg-white px-4 py-2.5 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F] disabled:opacity-50"
              >
                Lister les tools (tools/list)
              </button>
            </div>

            {responseText && (
              <pre className="max-h-72 overflow-auto border border-[#E3DDD2] bg-[#FAF8F4] p-4 font-mono text-[11px] leading-relaxed text-[#141413]">
                {responseText}
              </pre>
            )}
          </div>

          <div className="border border-[#E3DDD2] bg-[#F2EFE8]/70 p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141413]">
                Configuration client MCP (Claude / Cursor)
              </h3>
              <button
                type="button"
                onClick={() => void handleCopyConfig()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B3B6F] hover:underline"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copié
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copier JSON
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto border border-[#E3DDD2] bg-white p-3.5 font-mono text-[11px] text-[#141413]">
              {clientConfigSnippet}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
