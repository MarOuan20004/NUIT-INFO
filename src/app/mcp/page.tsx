"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Play, ShieldCheck } from "lucide-react";

const MCP_TOOLS = [
  {
    name: "search_museum_rag",
    kind: "Lecture RAG",
    description:
      "Recherche sémantique vectorielle dans les œuvres 2006–2046 (titres, années, image_url, similarités).",
  },
  {
    name: "verify_claim_info_intox",
    kind: "Maths + IA",
    description:
      "Calcule le score de fiabilité pondéré à 5 critères, la marge d'incertitude et les zones incertaines.",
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
      "Ajoute une nouvelle œuvre en base et l'indexe dans le RAG. Protégé par Zod, filtre anti-injection et confirm: true.",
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
      // ignore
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
      <section className="bg-black p-8 md:p-10 text-white space-y-3">
        <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFDB7D]">
          Défi Cyberg « IA qu&apos;à demander » · Streamable HTTP MCP
        </p>
        <h1 className="font-louvre-serif text-4xl font-normal text-white md:text-5xl">
          Serveur MCP du Musée
        </h1>
        <p className="max-w-2xl text-sm font-light leading-relaxed text-[#C6C6C6]">
          Connectez Claude, Cursor ou MCP Inspector directement sur{" "}
          <code className="border border-white/25 bg-[#1A1A1A] px-2 py-0.5 font-mono text-xs text-[#FFDB7D]">
            /api/mcp
          </code>{" "}
          pour interroger le RAG, vérifier une affirmation, exécuter DocAgent ou
          publier une œuvre.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-louvre-serif text-3xl text-black">
            Quatre tools exposés
          </h2>
          <div className="divide-y divide-[#E5E5E5] border border-[#E5E5E5] bg-white">
            {MCP_TOOLS.map((tool) => (
              <div key={tool.name} className="p-5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-xs font-bold text-[#007A7C]">
                    {tool.name}
                  </code>
                  <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">
                    {tool.kind}
                  </span>
                </div>
                <p className="text-xs font-light leading-relaxed text-[#333333]">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 border-l-2 border-[#007A7C] bg-[#F6F6F6] p-4 text-xs text-[#333333]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#007A7C]"
              aria-hidden="true"
            />
            <span>
              Sécurité active : validation Zod, filtre anti-injection de prompt,
              confirmation obligatoire{" "}
              <code className="font-mono font-semibold">confirm=true</code> sur
              l&apos;écriture et auth Bearer optionnelle via{" "}
              <code className="font-mono font-semibold">MCP_API_TOKEN</code>.
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="border border-[#E5E5E5] bg-[#F6F6F6] p-6 space-y-4">
            <h2 className="font-louvre-serif text-3xl text-black">
              Console de test JSON-RPC
            </h2>

            <select
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value)}
              aria-label="Choisir un tool MCP à tester"
              className="w-full border border-[#C6C6C6] bg-white px-3.5 py-2.5 font-mono text-xs text-black focus:border-black focus:outline-none"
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
                publish_museum_exhibit (Action · confirm=false)
              </option>
            </select>

            {selectedTool === "search_museum_rag" && (
              <input
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                aria-label="Requête de test RAG"
                className="w-full border border-[#C6C6C6] bg-white px-3.5 py-2.5 text-xs text-black focus:border-black focus:outline-none"
              />
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={() => void runRpc("tools/call")}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#007A7C] disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {loading ? "Appel MCP…" : "Exécuter tools/call"}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void runRpc("tools/list")}
                className="font-louvre-label rounded-full border border-black bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white disabled:opacity-50"
              >
                tools/list
              </button>
            </div>

            {responseText && (
              <pre className="max-h-72 overflow-auto border border-[#E5E5E5] bg-white p-4 font-mono text-[11px] leading-relaxed text-[#1A1A1A]">
                {responseText}
              </pre>
            )}
          </div>

          <div className="border border-[#E5E5E5] bg-white p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.16em] text-black">
                Config client MCP (Claude / Cursor)
              </h3>
              <button
                type="button"
                onClick={() => void handleCopyConfig()}
                className="font-louvre-label inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#007A7C] hover:underline"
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
            <pre className="overflow-x-auto border border-[#E5E5E5] bg-[#F6F6F6] p-4 font-mono text-[11px] text-black">
              {clientConfigSnippet}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
