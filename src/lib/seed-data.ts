import { CORPUS_EXHIBITS } from "./corpus-v4";
import type { Exhibit } from "./types";

export const FEATURED_EXHIBITS: Exhibit[] = [
  {
    id: "exh-ips-2006",
    slug: "cellules-ips-yamanaka-2006",
    title: "Cellules souches pluripotentes induites (iPS)",
    year: 2006,
    era: "2006-2026",
    hall: "Santé & Vivant",
    inventor: "Shinya Yamanaka & Kazutoshi Takahashi",
    summary:
      "Reprogrammation de cellules adultes en cellules souches grâce à quatre facteurs génétiques, ouvrant la médecine régénérative éthique.",
    details:
      "En 2006, l'équipe de Kyoto démontre qu'une cellule mature peut retrouver son état pluripotent sans recourir à l'embryon. Récompensée par le prix Nobel de médecine 2012, cette découverte transforme la modélisation des maladies et les greffes cellulaires.",
    source_url: "https://www.nobelprize.org/prizes/medicine/2012/summary/",
    image_url: "/images/exhibits/ips-2006.webp",
    impact_score: 94,
    trust_status: "verified",
  },
  {
    id: "exh-lhc-2008",
    slug: "lhc-cern-cooperation-2008",
    title: "Mise en service du Grand Collisionneur de Hadrons (LHC)",
    year: 2008,
    era: "2006-2026",
    hall: "IA & Sciences",
    inventor: "CERN & plus de 10 000 scientifiques internationaux",
    summary:
      "Le plus grand instrument scientifique jamais construit, symbole d'une coopération internationale ouverte qui mènera à la découverte du boson de Higgs.",
    details:
      "Inauguré sous la frontière franco-suisse en 2008, l'anneau supraconducteur de 27 km réunit plus de 100 nationalités autour de la physique fondamentale, tout en faisant progresser la cryogénie, l'imagerie médicale et le calcul distribué mondial.",
    source_url: "https://home.cern/science/accelerators/large-hadron-collider",
    image_url: "/images/exhibits/lhc-2008.webp",
    impact_score: 93,
    trust_status: "verified",
  },
  {
    id: "exh-reprap-2010",
    slug: "impression-3d-reprap-2010",
    title: "Impression 3D open-source & mouvement RepRap",
    year: 2010,
    era: "2006-2026",
    hall: "Concours Lépine & Hasards Heureux",
    inventor: "Adrian Bowyer & communauté mondiale des FabLabs",
    summary:
      "Démocratisation des imprimantes 3D libres capables d'imprimer leurs propres pièces, rendant la réparation et le prototypage accessibles à tous.",
    details:
      "À partir de l'expiration des premiers brevets FDM et de l'essor des modèles RepRap en 2009–2010, des milliers d'ateliers citoyens, d'écoles et de makers produisent des prothèses légères, des pièces détachées et des instruments scientifiques à bas coût.",
    source_url: "https://reprap.org/",
    image_url: "/images/exhibits/reprap-2010.webp",
    impact_score: 87,
    trust_status: "verified",
  },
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
    image_url: "/images/exhibits/crispr-2012.webp",
    impact_score: 96,
    trust_status: "verified",
  },
  {
    id: "exh-ligo-2015",
    slug: "ondes-gravitationnelles-ligo-2015",
    title: "Première détection directe des ondes gravitationnelles",
    year: 2015,
    era: "2006-2026",
    hall: "IA & Sciences",
    inventor: "Collaborations LIGO & Virgo",
    summary:
      "Un siècle après Einstein, l'humanité écoute pour la première fois la vibration de l'espace-temps issue de la fusion de deux trous noirs.",
    details:
      "Le 14 septembre 2015, les interféromètres laser LIGO mesurent une déformation mille fois plus petite qu'un proton sur des bras de 4 km, ouvrant une nouvelle astronomie gravitationnelle.",
    source_url: "https://www.nobelprize.org/prizes/physics/2017/summary/",
    image_url: "/images/exhibits/ligo-2015.webp",
    impact_score: 94,
    trust_status: "verified",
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
    image_url: "/images/exhibits/wasm-2017.webp",
    impact_score: 88,
    trust_status: "verified",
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
    image_url: "/images/exhibits/lepine-2019.webp",
    impact_score: 84,
    trust_status: "verified",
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
    image_url: "/images/exhibits/alphafold-2020.webp",
    impact_score: 95,
    trust_status: "verified",
  },
  {
    id: "exh-jwst-2022",
    slug: "telescope-spatial-james-webb-2022",
    title: "Télescope spatial James Webb : Premières lumières de l'Univers",
    year: 2022,
    era: "2006-2026",
    hall: "IA & Sciences",
    inventor: "NASA, ESA & Agence spatiale canadienne",
    summary:
      "Déploiement sans faute d'un miroir doré de 6,5 m à 1,5 million de kilomètres pour observer les premières galaxies et atmosphères d'exoplanètes.",
    details:
      "Publiées en juillet 2022, ses premières images infrarouges révèlent la formation d'étoiles et la composition chimique de mondes lointains avec une netteté inédite, fruit de vingt ans d'ingénierie de précision.",
    source_url: "https://www.esa.int/Science_Exploration/Space_Science/Webb",
    image_url: "/images/exhibits/jwst-2022.webp",
    impact_score: 93,
    trust_status: "verified",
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
    image_url: "/images/exhibits/perovskite-2023.webp",
    impact_score: 91,
    trust_status: "verified",
  },
  {
    id: "exh-sodium-2025",
    slug: "batteries-sodium-ion-stationnaires-2025",
    title: "Batteries sodium-ion stationnaires sans lithium ni cobalt",
    year: 2025,
    era: "2006-2026",
    hall: "Climat & Énergie",
    inventor: "Consortiums européens & laboratoires CNRS / RS2E",
    summary:
      "Stockage massif d'énergies renouvelables à partir d'éléments abondants, réduisant la pression minière et le risque d'emballement thermique.",
    details:
      "L'industrialisation des cellules sodium-ion à anodes en carbone dur permet de lisser la production solaire et éolienne locale à moindre coût matière et avec une recyclabilité simplifiée.",
    source_url: "https://www.energie-rs2e.com/",
    image_url: "/images/exhibits/sodium-2025.webp",
    impact_score: 89,
    trust_status: "verified",
  },
  {
    id: "exh-canopee-2028",
    slug: "forets-urbaines-capteurs-passifs-2028",
    title: "Îlots de fraîcheur urbains à sols perméables & capteurs passifs",
    year: 2028,
    era: "2027-2046",
    hall: "Climat & Énergie",
    inventor: "Souvenir 2046 — Collectif Canopée Urbaine",
    summary:
      "Réseau d'avenues désimperméabilisées et d'ombrières végétales pilotant l'arrosage par eau de pluie sans dépense énergétique.",
    details:
      "Souvenir rapporté de 2046 : en abaissant de 4 à 6 °C la température nocturne des centres-villes durant les canicules, ces corridors biologiques ont réconcilié architecture patrimoniale et résilience climatique.",
    source_url: "",
    image_url: "/images/exhibits/canopee-2028.webp",
    impact_score: 88,
    trust_status: "uncertain",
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
    image_url: "/images/exhibits/mycelium-2031.webp",
    impact_score: 89,
    trust_status: "uncertain",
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
    image_url: "/images/exhibits/opensign-2034.webp",
    impact_score: 92,
    trust_status: "uncertain",
  },
  {
    id: "exh-hydro-2039",
    slug: "reseau-micro-hydraulique-urbain-2039",
    title: "Micro-turbines d'eau pluviale en réseau gravitaire",
    year: 2039,
    era: "2027-2046",
    hall: "Concours Lépine & Hasards Heureux",
    inventor: "Collectif HydroCité",
    summary:
      "Récupération d'énergie dans les descentes d'eaux pluviales urbaines pour alimenter l'éclairage public de quartier.",
    details:
      "Souvenir de 2039 : des capteurs de débit intelligents ajustent la charge des micro-turbines lors des orages pour produire une électricité locale silencieuse et sans emprise au sol.",
    source_url: "",
    image_url: "/images/exhibits/hydrocite-2039.webp",
    impact_score: 86,
    trust_status: "uncertain",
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
    image_url: "/images/exhibits/corail-2042.webp",
    impact_score: 90,
    trust_status: "uncertain",
  },
  {
    id: "exh-eau-atm-2046",
    slug: "collecteur-eau-atmospherique-solaire-2046",
    title: "Collecteur d'eau atmosphérique en céramique plissée",
    year: 2046,
    era: "2027-2046",
    hall: "Concours Lépine & Hasards Heureux",
    inventor: "Souvenir 2046 — Atelier Lépine 2046",
    summary:
      "Condenseur passif à matériaux hygroscopiques biosourcés captant l'humidité nocturne pour produire de l'eau potable dans les zones arides.",
    details:
      "Dernier souvenir rapporté de 2046 : sans compresseur ni maintenance lourde, la géométrie plissée imite la carapace du scarabée du Namib et les hydrogels réversibles libèrent une eau pure au premier rayon du soleil.",
    source_url: "",
    image_url: "/images/exhibits/eau-atm-2046.webp",
    impact_score: 93,
    trust_status: "uncertain",
  },
];

const featuredSlugs = new Set(FEATURED_EXHIBITS.map((e) => e.slug));
const featuredTitles = new Set(
  FEATURED_EXHIBITS.map((e) => e.title.toLowerCase())
);

export const SEED_EXHIBITS: Exhibit[] = [
  ...FEATURED_EXHIBITS,
  ...CORPUS_EXHIBITS.filter(
    (e) =>
      !featuredSlugs.has(e.slug) && !featuredTitles.has(e.title.toLowerCase())
  ),
];
