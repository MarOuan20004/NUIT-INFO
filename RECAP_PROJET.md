# Récapitulatif Final — Le Musée des Réussites de l'Humanité (2006–2046)

**Événement :** La Nuit de l'Info 2026 (20e édition · Sujet 1)  
**Dépôt GitHub :** [https://github.com/MarOuan20004/NUIT-INFO](https://github.com/MarOuan20004/NUIT-INFO)  
**Dossier local :** `/home/ensimag/Téléchargements/MASTER_AI/NUIT_INFO/musee-futur`

---

## 1. Périmètre Final Validé

| Module / Défi | Partenaire | Route | Rôle |
| :--- | :--- | :--- | :--- |
| **Le Musée (2006–2046)** | Sujet National | `/` & `/api/exhibits`, `/api/rag` | Frise fluide 41 années, 17 œuvres illustrées, galerie RAG, ajout dynamique |
| **IA qu'à demander 🙋** | Cyberg | `/api/mcp` & `/mcp` | Serveur MCP Streamable HTTP (4 tools + sécurité Zod/anti-injection/`confirm: true`) |
| **DocAgent** | Quicky Prime | `/docagent` & `/api/docagent` | Pipeline 4 agents + RAG, diff *Avant → Après*, export `.md`/`.json`, publication BDD |
| **Info ou intox ?** | A2TS | `/info-intox` & `/api/info-intox` | Score maths pondéré 5 critères + incertitude `± %` + 3 démos pré-chargées |

---

## 2. Direction Artistique & Visuels

* **Esthétique :** *Galerie Claire Éditoriale* (`#FAF8F4` albâtre, `#141413` encre, filets fins `#E3DDD2`, accent unique `#1B3B6F` bleu outremer, titres Serif éditoriaux, zéro néon).
* **Visuels locaux :** 17 images WebP optimisées (1200×750) dans `public/images/exhibits/` + composant `ExhibitImage` avec cartel typographique de secours (zéro image cassée).
* **Navigation chronologique :** 41 années continues (2006 → 2046) avec transitions directionnelles, raccourcis clavier `←` `→`, slider fluide, 41 graduations cliquables et capsules d'époque (`src/lib/timeline-years.ts`).

---

## 3. Infrastructure & Déploiement (0 €, sans carte bancaire)

* **Vercel (`nuit-info1/nuit-info`) :** Next.js 15 Full-Stack (Pages + API + MCP).
* **Supabase :** PostgreSQL + `pgvector` (`supabase/schema.sql` pour base neuve, `supabase/migration_v2.sql` pour migrer la base v1).
* **Google Gemini API :** LLM (`gemini-2.5-flash`) + embeddings 768 dims avec mode dégradé local automatique.
