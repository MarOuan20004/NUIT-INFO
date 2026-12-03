# Le Musée des Réussites de l'Humanité (2006–2046) — Nuit de l'Info 2026

Application web dynamique full-stack (**Next.js 15 + TypeScript + Supabase PostgreSQL/pgvector + Google Gemini + Serveur MCP HTTP**) intégrant les 5 défis sélectionnés :

1. **IA qu'à demander 🙋 (Cyberg)** — Serveur MCP HTTP en ligne sur `/api/mcp` avec 4 tools (`search_museum_rag`, `verify_claim_info_intox`, `restore_memory_docagent`, `publish_museum_exhibit`).
2. **All in sur l'expérience utilisateur (CGI)** — Salon *Bluff Temporel & TCG du Musée* (`/casino`) avec Jetons de Curiosité gratuits, Conseiller probabiliste IA/RAG, mode aléatoire, sons Web Audio et page 404 thématisée.
3. **Data Detective (BGH Experts & Conseils)** — Audit transparent du score moyen du Musée (`/data-detective`), anomalies rejouables (doublon + score NULL), comparaison avant/après et journal d'audit persisté.
4. **DocAgent (Quicky Prime)** — Atelier multi-agents (`/docagent`) à 4 agents (*Analyseur, Chercheur RAG, Vérificateur, Rédacteur*), diff avant validation, export `.md`/`.json` et publication directe en BDD + RAG.
5. **Info ou intox ? (A2TS)** — Labo Maths + IA (`/info-intox`) à 5 critères pondérés explicables, intervalle d'incertitude, corroboration RAG et 3 exemples pré-chargés.

---

## Démarrage local immédiat (même sans clés API)

L'application démarre avec un **fallback mémoire + embeddings déterministes locaux** si les variables d'environnement ne sont pas encore renseignées :

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

---

## Mise en ligne 100 % gratuite (0 €, sans carte bancaire)

### 1. Base de données & RAG vectoriel — **Supabase**
1. Créez un compte gratuit sur [https://supabase.com](https://supabase.com) et un nouveau projet.
2. Ouvrez **SQL Editor → New Query**, collez le contenu de `supabase/schema.sql` et cliquez sur **Run**.
3. Dans **Project Settings → API**, récupérez :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

### 2. LLM & Embeddings gratuits — **Google AI Studio (Gemini)**
1. Allez sur [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) (gratuit, sans CB).
2. Créez une clé API → `GEMINI_API_KEY`.

### 3. Déploiement Web + API + Serveur MCP — **Vercel**
1. Poussez ce dossier sur un dépôt GitHub.
2. Importez le dépôt sur [https://vercel.com](https://vercel.com) (plan Hobby gratuit, sans CB).
3. Ajoutez les 4 variables d'environnement (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`) puis cliquez sur **Deploy**.
4. À la première visite de `/`, l'application insère automatiquement les œuvres initiales et leurs vecteurs `pgvector` dans Supabase.

---

## Brancher un client MCP (`IA qu'à demander`)

Le serveur MCP est accessible en **Streamable HTTP** sur :
- Local : `http://localhost:3000/api/mcp`
- En ligne : `https://VOTRE-SITE.vercel.app/api/mcp`

### Exemple avec Cursor / Claude Desktop / MCP Inspector (`mcp-remote`)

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
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/list",
    "params": {}
  }'
```

### Sécurité du serveur MCP
- Validation stricte des entrées via **Zod** (bornes de longueurs et années `2006–2046`).
- Détection et blocage des tentatives basiques de **prompt injection** / balises HTML.
- Le tool d'écriture (`publish_museum_exhibit`) exige explicitement `confirm: true` (sinon renvoie un aperçu sans modifier la BDD).
- Protection optionnelle par jeton Bearer via la variable `MCP_API_TOKEN`.
