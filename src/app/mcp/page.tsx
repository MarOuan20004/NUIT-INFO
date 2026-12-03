"use client";

import { useState } from "react";
import { Cpu, Play, ShieldCheck } from "lucide-react";

export default function McpPage() {
  const [selectedTool, setSelectedTool] = useState("search_museum_rag");
  const [queryInput, setQueryInput] = useState("écologie énergie 2046");
  const [responseText, setResponseText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function testToolCall() {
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
                    "Test de sécurité MCP : avec confirm=false, le serveur demande confirmation avant d'écrire.",
                  confirm: false,
                };

      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: selectedTool,
            arguments: args,
          },
        }),
      });
      const text = await res.text();
      setResponseText(text);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-emerald-400/30 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
            <Cpu className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            Serveur MCP HTTP du Musée — « IA qu&apos;à demander »
          </h1>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            Défi Cyberg · Streamable HTTP MCP
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Notre application expose un serveur{" "}
          <strong>Model Context Protocol (MCP)</strong> en ligne sur{" "}
          <code className="rounded bg-slate-950 px-2 py-0.5 text-amber-300">
            /api/mcp
          </code>{" "}
          avec <strong>4 tools</strong> connectés au RAG, à Info/Intox, à
          DocAgent et à la base de données du Musée.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">
            Les 4 Tools exposés &amp; Sécurité
          </h2>
          <ul className="space-y-2.5 text-xs text-slate-200">
            <li className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <strong className="text-amber-300">1. search_museum_rag</strong> —
              Recherche vectorielle sémantique dans les œuvres 2006–2046.
            </li>
            <li className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <strong className="text-amber-300">
                2. verify_claim_info_intox
              </strong>{" "}
              — Score mathématique + IA + incertitude sur une affirmation.
            </li>
            <li className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <strong className="text-amber-300">
                3. restore_memory_docagent
              </strong>{" "}
              — Orchestre les 4 agents DocAgent sur un texte brut.
            </li>
            <li className="rounded-lg bg-slate-950 p-3 border border-emerald-500/40">
              <strong className="text-emerald-300">
                4. publish_museum_exhibit (Action)
              </strong>{" "}
              — Écrit une nouvelle œuvre en BDD + l&apos;indexe dans le RAG.
              Protégé par validation Zod, filtre anti-prompt-injection et
              paramètre obligatoire <code>confirm: true</code>.
            </li>
          </ul>
          <p className="flex items-center gap-1.5 text-xs text-emerald-300 pt-1">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Garde-fou actif : injection bloquée &amp; prévisualisation si
            confirm=false.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">
            Testeur MCP JSON-RPC en direct
          </h2>
          <select
            value={selectedTool}
            onChange={(e) => setSelectedTool(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
          >
            <option value="search_museum_rag">search_museum_rag (Lecture RAG)</option>
            <option value="verify_claim_info_intox">
              verify_claim_info_intox (Maths + IA)
            </option>
            <option value="restore_memory_docagent">
              restore_memory_docagent (Multi-agents)
            </option>
            <option value="publish_museum_exhibit">
              publish_museum_exhibit (Action avec confirm=false)
            </option>
          </select>

          {selectedTool === "search_museum_rag" && (
            <input
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
            />
          )}

          <button
            type="button"
            disabled={loading}
            onClick={() => void testToolCall()}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {loading ? "Appel MCP..." : "Exécuter tools/call sur /api/mcp"}
          </button>

          {responseText && (
            <pre className="max-h-64 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-[11px] text-emerald-200">
              {responseText}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
}
