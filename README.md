# Le Musée des Réussites de l'Humanité (2006–2046) — Nuit de l'Info 2026

Application web dynamique full-stack (**Next.js 15 + TypeScript + Supabase PostgreSQL/pgvector + Google Gemini + Serveur MCP HTTP**) dédiée au **Sujet 1 (Le Musée des Réussites de l'Humanité)** et à **3 défis IA ciblés** :

1. **Sujet National — Le Musée (2006–2046)** : Frise chronologique fluide sur 41 années (`←` / `→`, slider, 41 graduations), **17 œuvres phares illustrées** (`public/images/exhibits/*.webp`), recherche sémantique RAG en galerie visuelle et ajout dynamique en base.
2. **IA qu'à demander 🙋 (Cyberg)** — Serveur MCP Streamable HTTP en ligne sur `/api/mcp` et console de test `/mcp` avec 4 tools (`search_museum_rag`, `verify_claim_info_intox`, `restore_memory_docagent`, `publish_museum_exhibit`).
3. **DocAgent (Quicky Prime)** — Atelier multi-agents (`/docagent`) à 4 agents (*Analyseur → Chercheur RAG → Vérificateur → Rédacteur*), détection de contradictions, prévisualisation diff *Avant → Après*, export `.md`/`.json` et publication directe au Musée.
4. **Info ou intox ? (A2TS)** — Labo Maths + IA (`/info-intox`) à 5 critères mathématiques pondérés, marge d'incertitude explicite (`± %`), corroboration RAG et 3 cas de démonstration pré-chargés.

---

## Démarrage local

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). L'application fonctionne même sans clés API grâce au fallback mémoire + embeddings locaux déterministes.

---

## Base de données Supabase (`pgvector`) & Mise en ligne Vercel

### Nouvelle installation Supabase
Exécutez `supabase/schema.sql` dans **Supabase → SQL Editor → Run**.

### Mise à jour d'une base Supabase v1 existante
Exécutez `supabase/migration_v2.sql` dans **Supabase → SQL Editor → Run** (ajoute `image_url`, met à jour la RPC `match_exhibits` et supprime les anciennes tables inutilisées).

### Variables d'environnement Vercel / `.env.local`
* `NEXT_PUBLIC_SUPABASE_URL`
* `NEXT_PUBLIC_SUPABASE_ANON_KEY`
* `SUPABASE_SERVICE_ROLE_KEY`
* `GEMINI_API_KEY` *(clé gratuite Google AI Studio)*
* `MCP_API_TOKEN` *(optionnel : active une auth Bearer sur `/api/mcp`)*

---

## Brancher un client MCP (`IA qu'à demander`)

Endpoint Streamable HTTP : `https://VOTRE-SITE.vercel.app/api/mcp`

```json
{
  "mcpServers": {
    "musee-nuit-info-2026": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://VOTRE-SITE.vercel.app/api/mcp"]
    }
  }
}
```

### Test rapide avec `curl`

```bash
curl -s -X POST https://VOTRE-SITE.vercel.app/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```
