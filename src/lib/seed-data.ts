import type { Exhibit, AuditLog } from "./types";

export const SEED_EXHIBITS: Exhibit[] = [
  {
    id: "exh-crispr-2012",
    slug: "crispr-cas9-2012",
    title: "Ciseaux génétiques CRISPR-Cas9",
    year: 2012,
    era: "2006-2026",
    hall: "Santé & Vivant",
    inventor: "Emmanuelle Charpentier & Jennifer Doudna",
    summary:
      "Programmation précise de l'édition du génome ayant ouvert la voie aux thérapies géniques ciblées.",
    details:
      "Découverte publiée en 2012 démontrant qu'un ARN guide permet à l'enzyme Cas9 de couper l'ADN à un endroit exact. Lauréat du prix Nobel de chimie 2020, cette avancée a permis de traiter la drépanocytose et d'accélérer la recherche agronomique durable.",
    source_url: "https://www.nobelprize.org/prizes/chemistry/2020/summary/",
    impact_score: 96,
    trust_status: "verified",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-alphafold-2020",
    slug: "alphafold-repliement-proteines-2020",
    title: "AlphaFold : Prédiction du repliement des protéines",
    year: 2020,
    era: "2006-2026",
    hall: "IA & Sciences",
    inventor: "Demis Hassabis, John Jumper & équipe DeepMind",
    summary:
      "Résolution par apprentissage profond d'un défi vieux de 50 ans en biologie structurale.",
    details:
      "En 2020 (CASP14), AlphaFold 2 a prédit la structure 3D de protéines avec une précision atomique, mettant plus de 200 millions de structures en libre accès pour la communauté scientifique mondiale.",
    source_url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/",
    impact_score: 95,
    trust_status: "verified",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-lepine-filtre-2019",
    slug: "concours-lepine-dessalement-solaire",
    title: "Dessalinisateur solaire passif (Concours Lépine)",
    year: 2019,
    era: "2006-2026",
    hall: "Concours Lépine & Hasards Heureux",
    inventor: "Collectifs d'inventeurs indépendants",
    summary:
      "Distillation solaire low-tech inspirée des matériaux poreux pour produire de l'eau potable sans réseau électrique.",
    details:
      "Né d'expérimentations de terrain et primé pour sa simplicité mécanique, le dispositif utilise la capillarité et l'évaporation multi-étages pour récupérer la chaleur latente de condensation.",
    source_url: "https://www.concours-lepine.com/",
    impact_score: 84,
    trust_status: "verified",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-wasm-2017",
    slug: "webassembly-standard-ouvert-2017",
    title: "WebAssembly (Wasm) : Calcul haute performance dans le navigateur",
    year: 2017,
    era: "2006-2026",
    hall: "IA & Sciences",
    inventor: "W3C WebAssembly Working Group",
    summary:
      "Format binaire portable permettant d'exécuter de l'IA frugale et des moteurs scientifiques directement côté client.",
    details:
      "Standardisé par le W3C en 2019 après son lancement en 2017, WebAssembly permet de faire tourner des modèles quantifiés, des simulateurs et des compilateurs en local dans le navigateur sans serveur lourd.",
    source_url: "https://webassembly.org/",
    impact_score: 88,
    trust_status: "verified",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-perovskite-2023",
    slug: "cellules-tandem-perovskite-silicium",
    title: "Panneaux solaires tandem Pérovskite-Silicium (>33 %)",
    year: 2023,
    era: "2006-2026",
    hall: "Climat & Énergie",
    inventor: "Consortiums photovoltaïques européens & HZB",
    summary:
      "Franchissement de la limite théorique du silicium seul grâce à l'empilement de couches captant différents spectres.",
    details:
      "En combinant une cellule pérovskite (lumière bleue) et une cellule silicium (lumière rouge), le rendement dépasse 33 % en laboratoire tout en réduisant la surface nécessaire à puissance égale.",
    source_url: "https://www.helmholtz-berlin.de/",
    impact_score: 91,
    trust_status: "verified",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-mycelium-2031",
    slug: "beton-vivant-mycelium-auto-cicatrisant-2031",
    title: "Béton biosourcé auto-cicatrisant au mycélium",
    year: 2031,
    era: "2027-2046",
    hall: "Climat & Énergie",
    inventor: "Souvenir 2046 — Consortium Matériaux Vivants",
    summary:
      "Matériau de construction à bilan carbone négatif capable de combler ses microfissures par biominéralisation.",
    details:
      "Souvenir rapporté de 2046 : en encapsulant des spores fongiques et des bactéries calcifiantes dans des agrégats recyclés, les ouvrages urbains réparent leurs fissures sous l'effet de l'humidité ambiante.",
    source_url: "",
    impact_score: 89,
    trust_status: "uncertain",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-traducteur-signes-2034",
    slug: "lunettes-traduction-langue-signes-locale-2034",
    title: "Lunettes ouvertes de traduction bidirectionnelle LSF en temps réel",
    year: 2034,
    era: "2027-2046",
    hall: "Accessibilité & Lien Social",
    inventor: "Souvenir 2046 — Collectif OpenSign",
    summary:
      "Dispositif léger et open-source fonctionnant sans cloud pour briser les barrières entre personnes sourdes et entendantes.",
    details:
      "Souvenir de 2046 : grâce à des puces neuromorphiques basse consommation et à la co-conception avec les communautés sourdes, la traduction respecte la grammaire spatiale et les expressions faciales.",
    source_url: "",
    impact_score: 92,
    trust_status: "uncertain",
    is_duplicate_anomaly: false,
  },
  {
    id: "exh-corail-2042",
    slug: "recifs-imprimes-symbiose-thermique-2042",
    title: "Récifs bioréceptifs & micro-algues thermorésistantes",
    year: 2042,
    era: "2027-2046",
    hall: "Climat & Énergie",
    inventor: "Souvenir 2046 — Mission Océans",
    summary:
      "Structures poreuses en carbonate marin couplées à une évolution assistée de zooxanthelles tolérant +2,5 °C.",
    details:
      "Souvenir de 2046 : les lagons pilotes ont retrouvé 60 % de leur biodiversité en huit ans en combinant géométrie hydrodynamique imprimée et sélection naturelle accélérée en bassins côtiers.",
    source_url: "",
    impact_score: 90,
    trust_status: "uncertain",
    is_duplicate_anomaly: false,
  },
  // Anomalie 1 pour Data Detective : doublon volontaire d'AlphaFold dans une autre salle
  {
    id: "exh-alphafold-dup",
    slug: "alphafold-repliement-proteines-doublon",
    title: "AlphaFold : Prédiction du repliement des protéines (Copie Salle Santé)",
    year: 2020,
    era: "2006-2026",
    hall: "Santé & Vivant",
    inventor: "Demis Hassabis, John Jumper & équipe DeepMind",
    summary:
      "Entrée dupliquée détectable par Data Detective : même invention indexée dans deux salles distinctes.",
    details:
      "Cette fiche est un doublon exact de l'entrée 'AlphaFold : Prédiction du repliement des protéines' (salle IA & Sciences). Elle fausse le comptage total et l'indice moyen du musée.",
    source_url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/",
    impact_score: 95,
    trust_status: "verified",
    is_duplicate_anomaly: true,
  },
  // Anomalie 2 pour Data Detective : score d'impact manquant (null) compté comme 0 dans une moyenne naïve
  {
    id: "exh-archive-incomplete-2039",
    slug: "reseau-micro-hydraulique-urbain-2039",
    title: "Micro-turbines d'eau pluviale en réseau gravitaire",
    year: 2039,
    era: "2027-2046",
    hall: "Concours Lépine & Hasards Heureux",
    inventor: "Collectif HydroCité",
    summary:
      "Récupération d'énergie dans les descentes d'eaux pluviales urbaines (fiche incomplète : score d'impact non renseigné).",
    details:
      "Souvenir partiel de 2039 : les capteurs de débit intelligents ajustent la charge des micro-turbines lors des orages pour alimenter l'éclairage public de quartier. Le score d'impact n'a pas encore été évalué (null).",
    source_url: "",
    impact_score: null,
    trust_status: "uncertain",
    is_duplicate_anomaly: false,
  },
];

export const SEED_AUDIT_LOGS: AuditLog[] = [
  {
    id: "audit-seed-1",
    exhibit_id: "exh-crispr-2012",
    exhibit_title: "Ciseaux génétiques CRISPR-Cas9",
    anomaly_type: "Vérification de source initiale",
    initial_metric: 96,
    corrected_metric: 96,
    decision: "accepted",
    reason: "Référence Nobel 2020 vérifiée et cohérente avec la chronologie 2006–2026.",
    reviewer: "Conservateur IA",
    created_at: "2026-12-03T18:00:00.000Z",
  },
];
