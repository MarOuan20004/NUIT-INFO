// Fichier généré automatiquement depuis Corpus_Musee_Reussites_Humanite_Fusionne-v4.xlsx
// Expositions: 9 | Objets: 119 | Documents: 148 | Extraits RAG: 310

import type { Exhibit, MuseumDocument } from "./types";

export interface CorpusExposition {
  id: string;
  name: string;
  theme: string;
  type: string;
  description: string;
  period_covered: string;
}

export interface CorpusRagExcerpt {
  id: string;
  excel_object_id: string;
  excel_doc_id: string;
  info_type: string;
  content: string;
}

export const CORPUS_EXPOSITIONS: CorpusExposition[] = [
  {
    "id": "EXP01",
    "name": "Salle 1 – L'éveil des machines",
    "theme": "Intelligence artificielle",
    "type": "Permanente",
    "description": "Des réseaux de neurones qui reconnaissent les images aux décodeurs des pleurs de nourrissons, au langage des mammifères, aux jumeaux numériques médicaux et aux lois physiques découvertes par IA (2006–2045).",
    "period_covered": "2006 – 2045"
  },
  {
    "id": "EXP02",
    "name": "Salle 2 – Cap sur les étoiles",
    "theme": "Exploration spatiale",
    "type": "Permanente",
    "description": "Rovers martiens, fusées réutilisables, retour vers la Lune, murs lunaires imprimés par loupes solaires, station dans les nuages de Vénus, vie sous la glace d'Europe et voile interstellaire (2006–2045).",
    "period_covered": "2006 – 2045"
  },
  {
    "id": "EXP03",
    "name": "Salle 3 – Le code du vivant",
    "theme": "Innovations technologiques",
    "type": "Permanente",
    "description": "Cellules souches iPS, CRISPR, vaccins ARNm, repousse naturelle des dents, enzymes mangeuses de microplastiques, cœur vivant imprimé en 3D, vaccin universel et arbres bioluminescents (2006–2044).",
    "period_covered": "2006 – 2044"
  },
  {
    "id": "EXP04",
    "name": "Salle 4 – L'énergie des étoiles",
    "theme": "Innovations technologiques",
    "type": "Permanente",
    "description": "De l'ignition laser du NIF et du chantier ITER jusqu'à la peinture solaire au rouleau, aux vitres produisant du courant la nuit, aux réacteurs de fusion compacts, aux routes électriques et à la centrale orbitale (2022–2044).",
    "period_covered": "2022 – 2044"
  },
  {
    "id": "EXP05",
    "name": "Salle 5 – Le numérique dans la poche",
    "theme": "Innovations technologiques",
    "type": "Permanente",
    "description": "Smartphone, blockchain, calcul quantique, lunettes à hologrammes tactiles par ultrasons, batterie au sel rechargeable en 45 secondes, stockage d'Internet dans l'ADN, appareils cicatrisants et réseau quantique inviolable (2006–2043).",
    "period_covered": "2006 – 2043"
  },
  {
    "id": "EXP06",
    "name": "Salle 6 – Les grandes découvertes",
    "theme": "Histoire des sciences",
    "type": "Permanente",
    "description": "Boson de Higgs, ondes gravitationnelles, image d'un trou noir, carte en couleurs d'une exoplanète, écoute du Big Bang par LISA, supraconductivité à température ambiante, détection de la matière noire et horloge nucléaire (2009–2045).",
    "period_covered": "2009 – 2045"
  },
  {
    "id": "EXP07",
    "name": "Salle 7 – 2027-2046 : souvenirs du futur",
    "theme": "Futur des civilisations",
    "type": "Permanente (fiction)",
    "description": "Bases lunaires, dirigeables solaires reboisant le Sahel, fermes flottantes marines, exosquelettes textiles sous les vêtements, façades à micro-algues, timbres préventifs et inauguration du musée en 2046.",
    "period_covered": "2029 – 2046"
  },
  {
    "id": "EXP08",
    "name": "Exposition éphémère – Le cabinet des curiosités",
    "theme": "Histoire des sciences",
    "type": "Éphémère",
    "description": "Le mathématicien qui refuse la médaille Fields, le steak cultivé, l'orchestre symphonique de levures vivantes, le livre réimprimable 10 000 fois à la lumière, le parapluie d'air ionisé, les vêtements caméléons et la mémoire d'odeurs (2006–2043).",
    "period_covered": "2006 – 2043"
  },
  {
    "id": "EXP09",
    "name": "Salle 8 – Climat, énergie et société",
    "theme": "Futur des civilisations",
    "type": "Permanente",
    "description": "Accords climatiques, béton vivant auto-réparateur, récifs enzymatiques digérant les plastiques en mer, tours transformant le CO₂ de l'air en briques, navires à ailes rigides et restauration de 1 200 km de coraux (2012–2044).",
    "period_covered": "2012 – 2044"
  }
];

export const CORPUS_EXHIBITS: Exhibit[] = [
  {
    "id": "exh-obj01",
    "slug": "alexnet-l-ia-apprend-a-voir-2012",
    "title": "AlexNet : l'IA apprend à voir",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton (Univ. de Toronto)",
    "summary": "Un réseau de neurones profond, entraîné sur des cartes graphiques, remporte le concours de reconnaissance d'images ImageNet 2012 avec une avance énorme. C'est le déclic de la révolution du deep learning.",
    "details": "Un réseau de neurones profond, entraîné sur des cartes graphiques, remporte le concours de reconnaissance d'images ImageNet 2012 avec une avance énorme. C'est le déclic de la révolution du deep learning.\n\nPourquoi c'est une réussite : Il prouve qu'avec beaucoup de données et de puissance de calcul, les réseaux de neurones battent les méthodes classiques de vision par ordinateur.\n\nLe saviez-vous ? Taux d'erreur (top-5) de 15,3 % au concours, contre 26,2 % pour le deuxième.",
    "source_url": "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj02",
    "slug": "alphago-bat-lee-sedol-2016",
    "title": "AlphaGo bat Lee Sedol",
    "year": 2016,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "DeepMind (Google)",
    "summary": "En mars 2016 à Séoul, le programme AlphaGo bat 4 à 1 Lee Sedol, l'un des meilleurs joueurs de go du monde. Beaucoup pensaient cet exploit encore lointain de dix ans.",
    "details": "En mars 2016 à Séoul, le programme AlphaGo bat 4 à 1 Lee Sedol, l'un des meilleurs joueurs de go du monde. Beaucoup pensaient cet exploit encore lointain de dix ans.\n\nPourquoi c'est une réussite : Le go était considéré comme trop intuitif pour une machine. AlphaGo combine apprentissage profond et recherche d'arbres.\n\nLe saviez-vous ? Le « coup 37 » d'AlphaGo n'avait qu'une chance sur 10 000 d'être joué. Lee Sedol a répondu à la 4e partie par un coup tout aussi improbable, le « coup 78 ».",
    "source_url": "https://blog.google/topics/machine-learning/alphagos-ultimate-challenge/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj03",
    "slug": "le-transformer-2017",
    "title": "Le Transformer",
    "year": 2017,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Ashish Vaswani et al. (Google Brain / Google Research)",
    "summary": "L'article « Attention Is All You Need » propose une architecture fondée uniquement sur le mécanisme d'attention. Elle devient la base de presque tous les grands modèles de langage.",
    "details": "L'article « Attention Is All You Need » propose une architecture fondée uniquement sur le mécanisme d'attention. Elle devient la base de presque tous les grands modèles de langage.\n\nPourquoi c'est une réussite : Plus rapide à entraîner en parallèle que les réseaux récurrents, elle a rendu possibles les LLM modernes.\n\nLe saviez-vous ? Les huit auteurs sont tous présentés comme contributeurs à égalité, et l'ordre des noms a été tiré au hasard.",
    "source_url": "https://arxiv.org/abs/1706.03762",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj04",
    "slug": "alphafold2-predit-les-proteines-2020",
    "title": "AlphaFold2 prédit les protéines",
    "year": 2020,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Demis Hassabis, John Jumper (Google DeepMind)",
    "summary": "Un modèle d'IA prédit la forme 3D des protéines à partir de leur séquence d'acides aminés, un problème ouvert depuis les années 1970. Prix Nobel de chimie 2024 (avec David Baker).",
    "details": "Un modèle d'IA prédit la forme 3D des protéines à partir de leur séquence d'acides aminés, un problème ouvert depuis les années 1970. Prix Nobel de chimie 2024 (avec David Baker).\n\nPourquoi c'est une réussite : Connaître la forme d'une protéine aide à comprendre les maladies, la résistance aux antibiotiques et à concevoir des médicaments.\n\nLe saviez-vous ? Plus de deux millions de personnes dans 190 pays l'ont déjà utilisé.",
    "source_url": "https://www.nobelprize.org/prizes/chemistry/2024/press-release/",
    "image_url": "/images/exhibits/alphafold-2020.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj05",
    "slug": "chatgpt-ouvre-l-ia-au-grand-public-2022",
    "title": "ChatGPT ouvre l'IA au grand public",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "OpenAI",
    "summary": "Lancé le 30 novembre 2022 en aperçu de recherche gratuit, ce chatbot fait découvrir l'IA générative à des centaines de millions de personnes.",
    "details": "Lancé le 30 novembre 2022 en aperçu de recherche gratuit, ce chatbot fait découvrir l'IA générative à des centaines de millions de personnes.\n\nPourquoi c'est une réussite : Il rend l'IA conversationnelle utilisable par tous, sans compétence technique. Il pose aussi de nouvelles questions sur la fiabilité des réponses.\n\nLe saviez-vous ? 1 million d'utilisateurs en cinq jours, selon Sam Altman.",
    "source_url": "https://openai.com/index/chatgpt/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj06",
    "slug": "les-reseaux-de-neurones-au-nobel-2024",
    "title": "Les réseaux de neurones au Nobel",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "John Hopfield, Geoffrey Hinton",
    "summary": "Le Nobel de physique 2024 récompense les bases de l'apprentissage automatique : la mémoire associative de Hopfield et la machine de Boltzmann de Hinton.",
    "details": "Le Nobel de physique 2024 récompense les bases de l'apprentissage automatique : la mémoire associative de Hopfield et la machine de Boltzmann de Hinton.\n\nPourquoi c'est une réussite : Il reconnaît que la révolution de l'IA repose sur des décennies de recherche fondamentale en physique.\n\nLe saviez-vous ? Le réseau de Hopfield s'inspire du « spin » des atomes, qui fait de chaque atome un minuscule aimant.",
    "source_url": "https://www.nobelprize.org/prizes/physics/2024/press-release/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj07",
    "slug": "curiosity-et-sa-grue-celeste-2012",
    "title": "Curiosity et sa grue céleste",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA / Jet Propulsion Laboratory",
    "summary": "Le 5 août 2012 (heure de Californie), une grue volante propulsée par des fusées dépose au bout de câbles le rover Curiosity, gros comme une voiture, dans le cratère Gale sur Mars.",
    "details": "Le 5 août 2012 (heure de Californie), une grue volante propulsée par des fusées dépose au bout de câbles le rover Curiosity, gros comme une voiture, dans le cratère Gale sur Mars.\n\nPourquoi c'est une réussite : Cette technique d'atterrissage inédite a ensuite été réutilisée pour le rover Perseverance en 2021.\n\nLe saviez-vous ? Les ingénieurs parlent des « 7 minutes de terreur » : impossible de piloter en direct, on attend le signal venu de Mars.",
    "source_url": "https://www.jpl.nasa.gov/missions/mars-science-laboratory-curiosity-rover-msl/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj08",
    "slug": "philae-se-pose-sur-une-comete-2014",
    "title": "Philae se pose sur une comète",
    "year": 2014,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "ESA (avec DLR, CNES, MPS, ASI)",
    "summary": "Le 12 novembre 2014, après dix ans de voyage à bord de la sonde Rosetta, le robot Philae réussit le premier atterrissage sur une comète, 67P/Tchourioumov-Guérassimenko.",
    "details": "Le 12 novembre 2014, après dix ans de voyage à bord de la sonde Rosetta, le robot Philae réussit le premier atterrissage sur une comète, 67P/Tchourioumov-Guérassimenko.\n\nPourquoi c'est une réussite : Première mission à orbiter autour d'une comète et à se poser dessus, pour étudier les briques d'origine du Système solaire.\n\nLe saviez-vous ? Philae a rebondi : il a touché le sol trois fois avant de s'immobiliser.",
    "source_url": "https://www.esa.int/Newsroom/Press_Releases/C_est_fait_!_Le_module_Philae_de_Rosetta_a_atterri",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj09",
    "slug": "la-fusee-qui-revient-se-poser-2015",
    "title": "La fusée qui revient se poser",
    "year": 2015,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "SpaceX",
    "summary": "Le 21 décembre 2015, pour la première fois, le premier étage d'une fusée qui a envoyé une charge en orbite revient se poser debout sur Terre.",
    "details": "Le 21 décembre 2015, pour la première fois, le premier étage d'une fusée qui a envoyé une charge en orbite revient se poser debout sur Terre.\n\nPourquoi c'est une réussite : Réutiliser les fusées fait fortement baisser le coût d'accès à l'espace.\n\nLe saviez-vous ? Le même vol a placé 11 satellites Orbcomm en orbite.",
    "source_url": "https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj10",
    "slug": "les-sept-planetes-de-trappist-1-2017",
    "title": "Les sept planètes de TRAPPIST-1",
    "year": 2017,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA (Spitzer) + équipe de Michaël Gillon (Université de Liège)",
    "summary": "En février 2017, des astronomes annoncent sept planètes de la taille de la Terre autour d'une petite étoile froide située à environ 40 années-lumière. Trois sont dans la zone habitable.",
    "details": "En février 2017, des astronomes annoncent sept planètes de la taille de la Terre autour d'une petite étoile froide située à environ 40 années-lumière. Trois sont dans la zone habitable.\n\nPourquoi c'est une réussite : C'est l'un des meilleurs systèmes pour chercher des atmosphères sur des mondes rocheux potentiellement habitables.\n\nLe saviez-vous ? Les sept orbites tiendraient toutes à l'intérieur de celle de Mercure.",
    "source_url": "https://www.nasa.gov/news-release/nasa-telescope-reveals-largest-batch-of-earth-size-habitable-zone-planets-around-single-star",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj11",
    "slug": "ingenuity-l-helicoptere-martien-2021",
    "title": "Ingenuity, l'hélicoptère martien",
    "year": 2021,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA / Jet Propulsion Laboratory",
    "summary": "Le 19 avril 2021, ce petit hélicoptère d'environ 1,8 kg devient le premier aéronef à réaliser un vol motorisé et contrôlé sur une autre planète.",
    "details": "Le 19 avril 2021, ce petit hélicoptère d'environ 1,8 kg devient le premier aéronef à réaliser un vol motorisé et contrôlé sur une autre planète.\n\nPourquoi c'est une réussite : Il prouve qu'on peut explorer Mars depuis les airs, malgré une atmosphère très ténue.\n\nLe saviez-vous ? Le premier vol a duré environ 40 secondes.",
    "source_url": "https://www.jpl.nasa.gov/news/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj12",
    "slug": "le-telescope-spatial-james-webb-2022",
    "title": "Le télescope spatial James Webb",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA, ESA, Agence spatiale canadienne",
    "summary": "Lancé fin 2021, le plus grand télescope spatial jamais envoyé dévoile ses premières images en couleur le 12 juillet 2022. Une nouvelle ère commence pour l'astronomie infrarouge.",
    "details": "Lancé fin 2021, le plus grand télescope spatial jamais envoyé dévoile ses premières images en couleur le 12 juillet 2022. Une nouvelle ère commence pour l'astronomie infrarouge.\n\nPourquoi c'est une réussite : Il observe les premières galaxies et analyse l'atmosphère des exoplanètes.\n\nLe saviez-vous ? Son « premier champ profond » montre l'amas SMACS 0723 tel qu'il était il y a 4,6 milliards d'années.",
    "source_url": "https://www.esa.int/Science_Exploration/Space_Science/Webb/First_images_from_Webb_telescope_reveal_unseen_Universe",
    "image_url": "/images/exhibits/jwst-2022.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj13",
    "slug": "dart-devie-un-asteroide-2022",
    "title": "DART dévie un astéroïde",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA / Johns Hopkins APL",
    "summary": "Le 26 septembre 2022, la sonde DART percute volontairement le petit astéroïde Dimorphos. Son orbite raccourcit de 32 minutes : c'est la première démonstration de défense planétaire.",
    "details": "Le 26 septembre 2022, la sonde DART percute volontairement le petit astéroïde Dimorphos. Son orbite raccourcit de 32 minutes : c'est la première démonstration de défense planétaire.\n\nPourquoi c'est une réussite : C'est la première fois que l'humanité modifie volontairement la trajectoire d'un corps céleste.\n\nLe saviez-vous ? La NASA visait au moins 73 secondes de changement. Le résultat a été plus de 25 fois supérieur.",
    "source_url": "https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj14",
    "slug": "artemis-ii-retour-vers-la-lune-2026",
    "title": "Artemis II, retour vers la Lune",
    "year": 2026,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA + Agence spatiale canadienne",
    "summary": "Lancée le 1er avril 2026, la mission emmène quatre astronautes (Reid Wiseman, Victor Glover, Christina Koch, Jeremy Hansen) autour de la Lune. C'est le premier vol habité vers la Lune depuis 1972.",
    "details": "Lancée le 1er avril 2026, la mission emmène quatre astronautes (Reid Wiseman, Victor Glover, Christina Koch, Jeremy Hansen) autour de la Lune. C'est le premier vol habité vers la Lune depuis 1972.\n\nPourquoi c'est une réussite : Cette mission teste en conditions réelles le vaisseau Orion et ses systèmes de survie, avant de futurs alunissages.\n\nLe saviez-vous ? L'équipage est allé plus loin de la Terre que n'importe quel humain avant lui.",
    "source_url": "https://www.nasa.gov/news-release/liftoff-nasa-launches-astronauts-on-historic-artemis-moon-mission/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj15",
    "slug": "les-cellules-souches-ips-2006",
    "title": "Les cellules souches iPS",
    "year": 2006,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Shinya Yamanaka",
    "summary": "En 2006, Shinya Yamanaka montre qu'en introduisant seulement quatre gènes, on peut reprogrammer des cellules adultes de souris en cellules souches capables de devenir n'importe quelle cellule. Nobel 2012.",
    "details": "En 2006, Shinya Yamanaka montre qu'en introduisant seulement quatre gènes, on peut reprogrammer des cellules adultes de souris en cellules souches capables de devenir n'importe quelle cellule. Nobel 2012.\n\nPourquoi c'est une réussite : Cette découverte ouvre la voie à l'étude des maladies sur des cellules de patients et à la médecine régénérative.\n\nLe saviez-vous ? Le Nobel 2012 réunit deux découvertes séparées de plus de 40 ans : Gurdon en 1962, Yamanaka en 2006.",
    "source_url": "https://nobelprize.org/prizes/medicine/2012/press-release/",
    "image_url": "/images/exhibits/ips-2006.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj16",
    "slug": "crispr-cas9-les-ciseaux-genetiques-2012",
    "title": "CRISPR-Cas9, les ciseaux génétiques",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Emmanuelle Charpentier, Jennifer Doudna",
    "summary": "En 2012, elles montrent qu'un système de défense des bactéries peut être reprogrammé pour couper l'ADN à l'endroit choisi. Modifier un gène devient l'affaire de quelques semaines. Nobel de chimie 2020.",
    "details": "En 2012, elles montrent qu'un système de défense des bactéries peut être reprogrammé pour couper l'ADN à l'endroit choisi. Modifier un gène devient l'affaire de quelques semaines. Nobel de chimie 2020.\n\nPourquoi c'est une réussite : C'est un outil universel pour la recherche, l'agriculture et la médecine (thérapies géniques).\n\nLe saviez-vous ? Tout est parti de l'étude d'une bactérie dangereuse pour l'humain : Streptococcus pyogenes.",
    "source_url": "https://www.nobelprize.org/prizes/chemistry/2020/press-release/",
    "image_url": "/images/exhibits/crispr-2012.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj17",
    "slug": "le-premier-steak-cultive-en-labo-2013",
    "title": "Le premier steak cultivé en labo",
    "year": 2013,
    "era": "2006-2026",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "Mark Post (Université de Maastricht)",
    "summary": "Le 5 août 2013 à Londres, deux goûteurs croquent le premier steak haché cultivé à partir de cellules souches de vache. Leur verdict : le goût est « proche de la viande ».",
    "details": "Le 5 août 2013 à Londres, deux goûteurs croquent le premier steak haché cultivé à partir de cellules souches de vache. Leur verdict : le goût est « proche de la viande ».\n\nPourquoi c'est une réussite : Il montre qu'on pourrait un jour produire de la viande sans élevage intensif.\n\nLe saviez-vous ? Ce steak a coûté environ 250 000 €, financés par Sergey Brin (cofondateur de Google). Jus de betterave et safran ont servi à lui donner sa couleur.",
    "source_url": "https://www.nbcnews.com/technolog/intense-flavor-330-000-burger-was-built-lab-hits-spot-6c10835460",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj18",
    "slug": "les-vaccins-a-arn-messager-2020",
    "title": "Les vaccins à ARN messager",
    "year": 2020,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Katalin Karikó, Drew Weissman",
    "summary": "Leur découverte, publiée en 2005, consiste à modifier les bases de l'ARNm pour éviter l'inflammation. Elle permet de créer en un temps record des vaccins contre la COVID-19, approuvés dès décembre 2020. Nobel 2023.",
    "details": "Leur découverte, publiée en 2005, consiste à modifier les bases de l'ARNm pour éviter l'inflammation. Elle permet de créer en un temps record des vaccins contre la COVID-19, approuvés dès décembre 2020. Nobel 2023.\n\nPourquoi c'est une réussite : Ces vaccins ont été développés et produits à une vitesse jamais vue pendant une pandémie.\n\nLe saviez-vous ? Plus de 13 milliards de doses de vaccins contre la COVID-19, tous types confondus, ont été administrées dans le monde.",
    "source_url": "https://www.nobelprize.org/prizes/medicine/2023/press-release/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj19",
    "slug": "le-genome-humain-enfin-complet-2022",
    "title": "Le génome humain enfin complet",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Consortium Telomere-to-Telomere (NHGRI, UC Santa Cruz, Univ. of Washington)",
    "summary": "Vingt ans après le premier brouillon, la séquence complète et sans trou des quelque 3 milliards de « lettres » d'un génome humain est publiée dans Science (31 mars 2022).",
    "details": "Vingt ans après le premier brouillon, la séquence complète et sans trou des quelque 3 milliards de « lettres » d'un génome humain est publiée dans Science (31 mars 2022).\n\nPourquoi c'est une réussite : Elle révèle des régions jusque-là invisibles, utiles pour comprendre les maladies génétiques.\n\nLe saviez-vous ? Les 8 % qui manquaient représentaient l'équivalent d'un chromosome entier.",
    "source_url": "https://www.nih.gov/news-events/news-releases/researchers-generate-first-complete-gapless-sequence-human-genome",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj20",
    "slug": "le-pont-numerique-cerveau-moelle-epiniere-2023",
    "title": "Le pont numérique cerveau–moelle épinière",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "EPFL, CHUV, UNIL, CEA-Leti Clinatec, CHU Grenoble Alpes, UGA",
    "summary": "Grâce à des implants qui décodent dans le cerveau l'intention de marcher et stimulent la moelle épinière, Gert-Jan, paralysé après un accident de vélo, remarche naturellement. Publié dans Nature le 24 mai 2023.",
    "details": "Grâce à des implants qui décodent dans le cerveau l'intention de marcher et stimulent la moelle épinière, Gert-Jan, paralysé après un accident de vélo, remarche naturellement. Publié dans Nature le 24 mai 2023.\n\nPourquoi c'est une réussite : C'est un exploit franco-suisse, en partie grenoblois (implants WIMAGINE du CEA), qui redonne une marche naturelle contrôlée par la pensée.\n\nLe saviez-vous ? Gert-Jan raconte qu'il peut de nouveau boire une bière debout au bar avec ses amis.",
    "source_url": "https://www.univ-grenoble-alpes.fr/news/headlines/brain-computer-interface-bci-enables-thought-controlled-walking-after-spinal-cord-injury-1249779.kjsp",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj21",
    "slug": "casgevy-premiere-therapie-crispr-2023",
    "title": "Casgevy, première thérapie CRISPR",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Vertex Pharmaceuticals & CRISPR Therapeutics",
    "summary": "Le 8 décembre 2023, la FDA américaine autorise Casgevy contre la drépanocytose, dès 12 ans. C'est le premier traitement autorisé aux États-Unis qui utilise CRISPR.",
    "details": "Le 8 décembre 2023, la FDA américaine autorise Casgevy contre la drépanocytose, dès 12 ans. C'est le premier traitement autorisé aux États-Unis qui utilise CRISPR.\n\nPourquoi c'est une réussite : Les ciseaux génétiques passent du laboratoire à l'hôpital.\n\nLe saviez-vous ? Onze ans seulement séparent la découverte de CRISPR-Cas9 (2012) de ce premier médicament.",
    "source_url": "https://asgct.org/publications/news/december-2023/fda-approves-u-s-first-crispr-edited-gene-therapy",
    "image_url": "/images/exhibits/crispr-2012.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj22",
    "slug": "ignition-de-fusion-au-nif-2022",
    "title": "Ignition de fusion au NIF",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "Lawrence Livermore National Laboratory",
    "summary": "Le 5 décembre 2022, 192 lasers compriment une capsule de deutérium-tritium. Pour la première fois, une réaction de fusion contrôlée produit plus d'énergie que les lasers n'en apportent.",
    "details": "Le 5 décembre 2022, 192 lasers compriment une capsule de deutérium-tritium. Pour la première fois, une réaction de fusion contrôlée produit plus d'énergie que les lasers n'en apportent.\n\nPourquoi c'est une réussite : C'est une preuve scientifique que la fusion peut libérer plus d'énergie qu'elle n'en consomme (à l'échelle de la cible).\n\nLe saviez-vous ? 2,05 mégajoules de laser en entrée, 3,15 mégajoules de fusion en sortie.",
    "source_url": "https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj23",
    "slug": "iter-le-chantier-du-soleil-artificiel-2024",
    "title": "ITER, le chantier du Soleil artificiel",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "ITER Organization (35 pays)",
    "summary": "Réacteur expérimental international en construction dans le sud de la France. Le calendrier révisé en 2024 prévoit le début de la recherche en 2034 et la phase deutérium-tritium en 2039.",
    "details": "Réacteur expérimental international en construction dans le sud de la France. Le calendrier révisé en 2024 prévoit le début de la recherche en 2034 et la phase deutérium-tritium en 2039.\n\nPourquoi c'est une réussite : Il doit démontrer qu'on peut produire de l'énergie de fusion à grande échelle avec un plasma entretenu longtemps.\n\nLe saviez-vous ? Son aimant supraconducteur pèse 10 000 tonnes et il est refroidi à −269 °C.",
    "source_url": "https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf",
    "image_url": "",
    "impact_score": 86,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj24",
    "slug": "l-iphone-et-le-smartphone-moderne-2007",
    "title": "L'iPhone et le smartphone moderne",
    "year": 2007,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Apple",
    "summary": "Présenté le 9 janvier 2007, il réunit dans un seul appareil un téléphone, un baladeur et l'accès à Internet, avec un écran tactile multipoint : c'est la naissance du smartphone moderne.",
    "details": "Présenté le 9 janvier 2007, il réunit dans un seul appareil un téléphone, un baladeur et l'accès à Internet, avec un écran tactile multipoint : c'est la naissance du smartphone moderne.\n\nPourquoi c'est une réussite : Il a lancé l'ère des applications mobiles et de l'Internet dans la poche.\n\nLe saviez-vous ? Prix de lancement : 499 $ (4 Go) ou 599 $ (8 Go).",
    "source_url": "https://www.apple.com/fr/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj25",
    "slug": "bitcoin-et-la-blockchain-2008",
    "title": "Bitcoin et la blockchain",
    "year": 2008,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "« Satoshi Nakamoto » (pseudonyme)",
    "summary": "Le 31 octobre 2008, un auteur anonyme publie un texte de neuf pages décrivant une monnaie numérique sans banque, fondée sur une chaîne de blocs sécurisée par preuve de travail.",
    "details": "Le 31 octobre 2008, un auteur anonyme publie un texte de neuf pages décrivant une monnaie numérique sans banque, fondée sur une chaîne de blocs sécurisée par preuve de travail.\n\nPourquoi c'est une réussite : La blockchain a ouvert un nouveau champ de recherche sur les registres décentralisés. Son coût énergétique reste débattu.\n\nLe saviez-vous ? On ne sait toujours pas qui se cache derrière ce pseudonyme, ni s'il s'agit d'une seule personne ou d'un groupe.",
    "source_url": "https://bitcoinmagazine.com/glossary/the-bitcoin-whitepaper",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj26",
    "slug": "sycamore-et-l-avantage-quantique-2019",
    "title": "Sycamore et l'avantage quantique",
    "year": 2019,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Google AI Quantum",
    "summary": "Selon l'article publié dans Nature le 23 octobre 2019, le processeur quantique Sycamore a réalisé en environ 200 secondes un calcul que Google estimait à 10 000 ans pour un supercalculateur.",
    "details": "Selon l'article publié dans Nature le 23 octobre 2019, le processeur quantique Sycamore a réalisé en environ 200 secondes un calcul que Google estimait à 10 000 ans pour un supercalculateur.\n\nPourquoi c'est une réussite : C'est une étape symbolique vers des ordinateurs quantiques utiles.\n\nLe saviez-vous ? Avec une autre méthode classique, IBM estimait que le même calcul prendrait 2,5 jours : un bel exemple de débat scientifique !",
    "source_url": "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj27",
    "slug": "le-mathematicien-qui-a-dit-non-2006",
    "title": "Le mathématicien qui a dit non",
    "year": 2006,
    "era": "2006-2026",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "Grigori Perelman",
    "summary": "Sa démonstration de la conjecture de Poincaré, posée en 1904, lui vaut la médaille Fields en 2006. Il la refuse, comme il refusera plus tard le prix d'un million de dollars de l'Institut Clay.",
    "details": "Sa démonstration de la conjecture de Poincaré, posée en 1904, lui vaut la médaille Fields en 2006. Il la refuse, comme il refusera plus tard le prix d'un million de dollars de l'Institut Clay.\n\nPourquoi c'est une réussite : Il résout l'un des sept « problèmes du millénaire », le seul résolu à ce jour.\n\nLe saviez-vous ? C'est le premier mathématicien à avoir refusé la médaille Fields.",
    "source_url": "https://www.nature.com/news/2006/060821/full/news060821-5.html",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj28",
    "slug": "le-boson-de-higgs-2012",
    "title": "Le boson de Higgs",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "CERN (expériences ATLAS et CMS)",
    "summary": "Le 4 juillet 2012, le CERN annonce l'observation d'une particule compatible avec le boson de Higgs. Elle est liée au mécanisme qui donne leur masse aux particules élémentaires.",
    "details": "Le 4 juillet 2012, le CERN annonce l'observation d'une particule compatible avec le boson de Higgs. Elle est liée au mécanisme qui donne leur masse aux particules élémentaires.\n\nPourquoi c'est une réussite : C'était la dernière pièce manquante du Modèle standard de la physique des particules.\n\nLe saviez-vous ? Le directeur général Rolf Heuer a demandé au public : « I think we have it, no ? » (« Je crois qu'on l'a, non ? »).",
    "source_url": "https://home.cern/news/press-release/cern/cern-experiments-observe-particle-consistent-long-sought-higgs-boson",
    "image_url": "/images/exhibits/lhc-2008.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj29",
    "slug": "les-ondes-gravitationnelles-2015",
    "title": "Les ondes gravitationnelles",
    "year": 2015,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Collaborations LIGO et Virgo",
    "summary": "Détectées le 14 septembre 2015 et annoncées le 11 février 2016, ces vibrations de l'espace-temps prédites par Einstein proviennent de la fusion de deux trous noirs.",
    "details": "Détectées le 14 septembre 2015 et annoncées le 11 février 2016, ces vibrations de l'espace-temps prédites par Einstein proviennent de la fusion de deux trous noirs.\n\nPourquoi c'est une réussite : Elles confirment la relativité générale et ouvrent une nouvelle façon d'observer l'Univers.\n\nLe saviez-vous ? Les deux trous noirs pesaient environ 29 et 36 fois la masse du Soleil. La collision a eu lieu il y a 1,3 milliard d'années.",
    "source_url": "https://www.ligo.caltech.edu/news/ligo20160211",
    "image_url": "/images/exhibits/ligo-2015.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj30",
    "slug": "la-premiere-image-d-un-trou-noir-2019",
    "title": "La première image d'un trou noir",
    "year": 2019,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Event Horizon Telescope (plus de 200 chercheurs)",
    "summary": "Le 10 avril 2019, un réseau de radiotélescopes qui forme un télescope virtuel de la taille de la Terre dévoile l'ombre du trou noir géant de la galaxie M87.",
    "details": "Le 10 avril 2019, un réseau de radiotélescopes qui forme un télescope virtuel de la taille de la Terre dévoile l'ombre du trou noir géant de la galaxie M87.\n\nPourquoi c'est une réussite : On voit pour la première fois ce qu'on ne pouvait jusque-là que calculer.\n\nLe saviez-vous ? Ce trou noir pèse 6,5 milliards de fois la masse du Soleil et se trouve à 55 millions d'années-lumière.",
    "source_url": "https://www.eso.org/public/news/eso1907/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj31",
    "slug": "le-kilogramme-redefini-2019",
    "title": "Le kilogramme redéfini",
    "year": 2019,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "BIPM / Conférence générale des poids et mesures",
    "summary": "Depuis le 20 mai 2019, le kilogramme n'est plus défini par un cylindre de métal conservé près de Paris, mais par une constante de la nature : la constante de Planck.",
    "details": "Depuis le 20 mai 2019, le kilogramme n'est plus défini par un cylindre de métal conservé près de Paris, mais par une constante de la nature : la constante de Planck.\n\nPourquoi c'est une réussite : Toutes les unités de base reposent désormais sur des constantes physiques stables partout dans l'Univers.\n\nLe saviez-vous ? Le cylindre « Le Grand K » avait servi de référence pendant 143 ans.",
    "source_url": "https://www.bipm.org/documents/20126/52505189/SI-statement.pdf/a42e1340-2a8f-7cf4-e5c6-ee090d908200",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj32",
    "slug": "base-lunaire-habitee-en-continu-2030",
    "title": "Base lunaire habitée en continu",
    "year": 2030,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction – programme Artemis imaginé",
    "summary": "En 2030, un petit avant-poste près du pôle Sud de la Lune accueille des équipages en relais toute l'année. Ils y testent ce qui servira pour Mars.",
    "details": "En 2030, un petit avant-poste près du pôle Sud de la Lune accueille des équipages en relais toute l'année. Ils y testent ce qui servira pour Mars.\n\nPourquoi c'est une réussite : Ancrage réel : la NASA présente Artemis II comme la base d'une présence durable sur la Lune avant Mars.\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.nasa.gov/news-release/liftoff-nasa-launches-astronauts-on-historic-artemis-moon-mission/",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj33",
    "slug": "le-steak-cultive-arrive-en-rayon-2032",
    "title": "Le steak cultivé arrive en rayon",
    "year": 2032,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2032, la viande cultivée devient un produit courant et abordable dans les supermarchés européens.",
    "details": "En 2032, la viande cultivée devient un produit courant et abordable dans les supermarchés européens.\n\nPourquoi c'est une réussite : Ancrage réel : en 2013, Mark Post imaginait déjà voir la viande cultivée en magasin dans 10 à 20 ans.\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.nbcnews.com/technolog/intense-flavor-330-000-burger-was-built-lab-hits-spot-6c10835460",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj34",
    "slug": "iter-commence-ses-recherches-2034",
    "title": "ITER commence ses recherches",
    "year": 2034,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "ITER Organization",
    "summary": "Selon le calendrier publié en 2024, ITER doit commencer ses opérations de recherche en 2034, avec des plasmas d'hydrogène et de deutérium.",
    "details": "Selon le calendrier publié en 2024, ITER doit commencer ses opérations de recherche en 2034, avec des plasmas d'hydrogène et de deutérium.\n\nPourquoi c'est une réussite : Ancrage réel : calendrier officiel d'ITER (2024).\n\nLe saviez-vous ? PRÉVISION – c'est un calendrier, pas un fait accompli.",
    "source_url": "https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf",
    "image_url": "",
    "impact_score": 82,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj35",
    "slug": "la-main-qui-obeit-a-la-pensee-2036",
    "title": "La main qui obéit à la pensée",
    "year": 2036,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction – suite imaginée du pont numérique",
    "summary": "En 2036, une version du pont numérique redonne à des personnes paralysées le contrôle de leurs bras et de leurs mains.",
    "details": "En 2036, une version du pont numérique redonne à des personnes paralysées le contrôle de leurs bras et de leurs mains.\n\nPourquoi c'est une réussite : Ancrage réel : les chercheurs de 2023 évoquaient déjà une stratégie comparable pour les bras et les mains, et pour la paralysie après un AVC.\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.univ-grenoble-alpes.fr/news/headlines/brain-computer-interface-bci-enables-thought-controlled-walking-after-spinal-cord-injury-1249779.kjsp",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj36",
    "slug": "la-pharmacie-generative-2038",
    "title": "La pharmacie générative",
    "year": 2038,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2038, des IA conçoivent en quelques jours des protéines-médicaments sur mesure, testées ensuite par des équipes humaines.",
    "details": "En 2038, des IA conçoivent en quelques jours des protéines-médicaments sur mesure, testées ensuite par des équipes humaines.\n\nPourquoi c'est une réussite : Ancrage réel : le Nobel 2024 récompense à la fois la prédiction (AlphaFold) et la conception de protéines nouvelles (David Baker).\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.nobelprize.org/prizes/chemistry/2024/press-release/",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj37",
    "slug": "premiere-fusion-deuterium-tritium-a-iter-2039",
    "title": "Première fusion deutérium-tritium à ITER",
    "year": 2039,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "ITER Organization",
    "summary": "Le calendrier révisé d'ITER place en 2039 le début des expériences avec le combustible deutérium-tritium, celui des futures centrales à fusion.",
    "details": "Le calendrier révisé d'ITER place en 2039 le début des expériences avec le combustible deutérium-tritium, celui des futures centrales à fusion.\n\nPourquoi c'est une réussite : Ancrage réel : calendrier ITER 2024, confirmé par l'IPP et Physics World.\n\nLe saviez-vous ? PRÉVISION – c'est un calendrier, pas un fait accompli.",
    "source_url": "https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf",
    "image_url": "",
    "impact_score": 82,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj38",
    "slug": "l-ordinateur-quantique-tolerant-aux-fautes-2041",
    "title": "L'ordinateur quantique tolérant aux fautes",
    "year": 2041,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2041, des ordinateurs quantiques qui corrigent leurs propres erreurs aident à découvrir de nouveaux matériaux pour les batteries.",
    "details": "En 2041, des ordinateurs quantiques qui corrigent leurs propres erreurs aident à découvrir de nouveaux matériaux pour les batteries.\n\nPourquoi c'est une réussite : Ancrage réel : l'article Sycamore (2019) indique que les applications utiles demandent encore des « qubits logiques tolérants aux fautes ».\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj39",
    "slug": "le-bouclier-planetaire-2043",
    "title": "Le bouclier planétaire",
    "year": 2043,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2043, un réseau de télescopes repère les astéroïdes dangereux des décennies à l'avance, et des sondes « impacteurs » sont prêtes à partir.",
    "details": "En 2043, un réseau de télescopes repère les astéroïdes dangereux des décennies à l'avance, et des sondes « impacteurs » sont prêtes à partir.\n\nPourquoi c'est une réussite : Ancrage réel : DART a prouvé la technique en 2022 et la NASA prépare le télescope NEO Surveyor.\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj40",
    "slug": "le-traducteur-universel-de-poche-2044",
    "title": "Le traducteur universel de poche",
    "year": 2044,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2044, une oreillette traduit les conversations en temps réel dans des centaines de langues, même sans connexion Internet.",
    "details": "En 2044, une oreillette traduit les conversations en temps réel dans des centaines de langues, même sans connexion Internet.\n\nPourquoi c'est une réussite : Ancrage réel : l'architecture Transformer (2017) a d'abord été testée sur la traduction automatique.\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://arxiv.org/abs/1706.03762",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj41",
    "slug": "une-electricite-presque-sans-carbone-2045",
    "title": "Une électricité presque sans carbone",
    "year": 2045,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Fiction",
    "summary": "En 2045, la majorité de l'électricité mondiale vient du solaire, de l'éolien et d'autres sources bas-carbone, avec des réseaux intelligents.",
    "details": "En 2045, la majorité de l'électricité mondiale vient du solaire, de l'éolien et d'autres sources bas-carbone, avec des réseaux intelligents.\n\nPourquoi c'est une réussite : Ancrage réel : le scénario « Zéro émission nette 2050 » de l'AIE et la synthèse du GIEC (2023).\n\nLe saviez-vous ? IMAGINAIRE – à présenter comme une fiction plausible.",
    "source_url": "https://www.iea.org/reports/net-zero-roadmap-a-global-pathway-to-keep-the-15-c-goal-in-reach",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj42",
    "slug": "inauguration-du-musee-des-reussites-de-l-humanite-2046",
    "title": "Inauguration du Musée des réussites de l'Humanité",
    "year": 2046,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Les Nuitudiants",
    "summary": "En 2046, le musée imaginé pendant la Nuit de l'Info 2026 ouvre ses portes, accessible à toutes et à tous.",
    "details": "En 2046, le musée imaginé pendant la Nuit de l'Info 2026 ouvre ses portes, accessible à toutes et à tous.\n\nPourquoi c'est une réussite : Ancrage : sujet national de la Nuit de l'Info 2026.\n\nLe saviez-vous ? Clin d'œil : c'est le musée que vous êtes en train de construire !",
    "source_url": "https://www.nuitdelinfo.com",
    "image_url": "",
    "impact_score": 78,
    "trust_status": "uncertain"
  },
  {
    "id": "exh-obj43",
    "slug": "reseaux-de-croyance-profonds-deep-belief-nets-2006",
    "title": "Réseaux de croyance profonds (Deep Belief Nets)",
    "year": 2006,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Geoffrey Hinton, Simon Osindero, Yee-Whye Teh (Univ. Toronto)",
    "summary": "Visualisation interactive de l'algorithme glouton couche par couche ayant relancé l'apprentissage profond en 2006 sur la reconnaissance de chiffres manuscrits.",
    "details": "Visualisation interactive de l'algorithme glouton couche par couche ayant relancé l'apprentissage profond en 2006 sur la reconnaissance de chiffres manuscrits.\n\nPourquoi c'est une réussite : Algorithme d'apprentissage glouton couche par couche utilisant des machines de Boltzmann restreintes, relançant la recherche sur les réseaux neuronaux profonds.\n\nLe saviez-vous ? La maquette présente l'algorithme original de 2006 sur la reconnaissance de chiffres manuscrits.",
    "source_url": "https://www.cs.toronto.edu/~hinton/absps/fastnc.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj44",
    "slug": "cadre-de-gestion-des-risques-de-l-ia-nist-ai-rmf-1-0-2023",
    "title": "Cadre de gestion des risques de l’IA (NIST AI RMF 1.0)",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "NIST (National Institute of Standards and Technology)",
    "summary": "Borne pédagogique détaillant les 4 fonctions du cadre NIST (Govern, Map, Measure, Manage) pour concevoir des systèmes d'IA fiables.",
    "details": "Borne pédagogique détaillant les 4 fonctions du cadre NIST (Govern, Map, Measure, Manage) pour concevoir des systèmes d'IA fiables.\n\nPourquoi c'est une réussite : Premier référentiel structuré autour de quatre fonctions (Govern, Map, Measure, Manage) pour évaluer et maîtriser les risques techniques et sociétaux de l'IA.\n\nLe saviez-vous ? Conçu comme un document évolutif révisable au plus tard en 2028.",
    "source_url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj45",
    "slug": "25-recommandations-pour-l-ia-en-france-2024",
    "title": "25 recommandations pour l’IA en France",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Commission de l'Intelligence Artificielle (France)",
    "summary": "Dispositif citoyen exposant les 6 axes stratégiques du rapport remis en mars 2024 sur l'emploi, la formation, l'investissement et la souveraineté européenne.",
    "details": "Dispositif citoyen exposant les 6 axes stratégiques du rapport remis en mars 2024 sur l'emploi, la formation, l'investissement et la souveraineté européenne.\n\nPourquoi c'est une réussite : Feuille de route nationale articulée autour de 6 axes (formation, investissement, calcul, données culturelles, gouvernance) pour la souveraineté numérique européenne.\n\nLe saviez-vous ? Remis en mars 2024, le rapport préconise un plan immédiat de sensibilisation et de formation continue de toute la population.",
    "source_url": "https://www.info.gouv.fr/upload/media/content/0001/09/4d3cc456dd2f5b9d79ee75feea63b47f10d75158.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj46",
    "slug": "observatoire-mondial-des-indicateurs-ia-2026-ai-index-2026",
    "title": "Observatoire mondial des indicateurs IA 2026 (AI Index)",
    "year": 2026,
    "era": "2006-2026",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Stanford Institute for Human-Centered AI (HAI)",
    "summary": "Mur de données interactif présentant les métriques 2026 : adoption organisationnelle (88 %), convergence États-Unis/Chine, centres de données et souveraineté.",
    "details": "Mur de données interactif présentant les métriques 2026 : adoption organisationnelle (88 %), convergence États-Unis/Chine, centres de données et souveraineté.\n\nPourquoi c'est une réussite : Baromètre de référence mesurant l'adoption mondiale de l'IA (88 % des organisations), les performances sur les benchmarks et la géopolitique des centres de données.\n\nLe saviez-vous ? En un an, la réussite sur le benchmark logiciel SWE-bench Verified est passée de 60 % à près de 100 % du niveau humain.",
    "source_url": "https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj47",
    "slug": "sonde-new-horizons-vers-pluton-2006",
    "title": "Sonde New Horizons vers Pluton",
    "year": 2006,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA / Johns Hopkins APL",
    "summary": "Réplique du vaisseau lancé en janvier 2006 à plus de 58 000 km/h vers Pluton et la ceinture de Kuiper, accompagnée des données de sa charge utile scientifique.",
    "details": "Réplique du vaisseau lancé en janvier 2006 à plus de 58 000 km/h vers Pluton et la ceinture de Kuiper, accompagnée des données de sa charge utile scientifique.\n\nPourquoi c'est une réussite : Première mission spatiale dédiée à l'exploration de Pluton, de Charon et de la ceinture de Kuiper, révélant la géologie complexe des mondes glacés externes.\n\nLe saviez-vous ? Lancée en janvier 2006 à plus de 58 000 km/h, c'était la sonde la plus rapide au départ de la Terre.",
    "source_url": "https://www.nasa.gov/pdf/139889main_PressKit12_05.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj48",
    "slug": "mission-spatiale-euclid-cartographie-de-l-univers-sombre-2024",
    "title": "Mission spatiale Euclid : cartographie de l’Univers sombre",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "ESA / Consortium Euclid",
    "summary": "Simulation issue des observations d'Euclid illustrant l'effet de lentille gravitationnelle faible pour sonder l'énergie noire et la matière noire.",
    "details": "Simulation issue des observations d'Euclid illustrant l'effet de lentille gravitationnelle faible pour sonder l'énergie noire et la matière noire.\n\nPourquoi c'est une réussite : Télescope spatial européen conçu pour cartographier la géométrie de l'Univers sombre et mesurer avec précision l'énergie noire et la matière noire.\n\nLe saviez-vous ? Euclid utilise l'effet de lentille gravitationnelle faible sur des milliards de galaxies pour sonder l'expansion cosmique.",
    "source_url": "https://arxiv.org/pdf/2405.13491",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj49",
    "slug": "cryptographie-post-quantique-ml-kem-fips-203-2024",
    "title": "Cryptographie post-quantique ML-KEM (FIPS 203)",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "NIST (National Institute of Standards and Technology)",
    "summary": "Borne cryptographique illustrant le standard fédéral ML-KEM (issu de CRYSTALS-Kyber) basé sur les réseaux euclidiens contre les attaques quantiques.",
    "details": "Borne cryptographique illustrant le standard fédéral ML-KEM (issu de CRYSTALS-Kyber) basé sur les réseaux euclidiens contre les attaques quantiques.\n\nPourquoi c'est une réussite : Premier standard fédéral de chiffrement résistant aux futurs ordinateurs quantiques, fondé sur la difficulté mathématique des réseaux euclidiens (Module-LWE).\n\nLe saviez-vous ? Issu de l'algorithme CRYSTALS-Kyber, il protège les échanges de clés sur Internet contre le déchiffrement rétroactif.",
    "source_url": "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=958462",
    "image_url": "/images/exhibits/ips-2006.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj50",
    "slug": "cristaux-poreux-mof-metal-organic-frameworks-2025",
    "title": "Cristaux poreux MOF (Metal-Organic Frameworks)",
    "year": 2025,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Susumu Kitagawa, Richard Robson & Omar Yaghi (Nobel Chimie 2025)",
    "summary": "Échantillon et maquette atomique des charpentes métallo-organiques à cavités géantes capables de récolter l'eau du désert, piéger les PFAS et stocker l'hydrogène.",
    "details": "Échantillon et maquette atomique des charpentes métallo-organiques à cavités géantes capables de récolter l'eau du désert, piéger les PFAS et stocker l'hydrogène.\n\nPourquoi c'est une réussite : Matériaux cristallins à cavités moléculaires géantes capables de capturer le CO₂, piéger les polluants PFAS, stocker l'hydrogène ou récolter l'eau de l'air du désert.\n\nLe saviez-vous ? Leurs inventeurs (Kitagawa, Robson, Yaghi) ont reçu le prix Nobel de chimie 2025 pour ces « nouvelles pièces pour la chimie ».",
    "source_url": "https://www.nobelprize.org/uploads/2025/11/popular-chemistryprize2025-2.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj51",
    "slug": "le-graphene-2d-cristal-d-un-atome-d-epaisseur-2010",
    "title": "Le graphène 2D, cristal d’un atome d’épaisseur",
    "year": 2010,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Andre Geim & Konstantin Novoselov (Nobel Physique 2010)",
    "summary": "Démonstrateur du premier cristal bidimensionnel d'un seul atome d'épaisseur, plus résistant que l'acier et conducteur transparent exceptionnel.",
    "details": "Démonstrateur du premier cristal bidimensionnel d'un seul atome d'épaisseur, plus résistant que l'acier et conducteur transparent exceptionnel.\n\nPourquoi c'est une réussite : Premier matériau bidimensionnel isolé par exfoliation, combinant une résistance mécanique supérieure à l'acier et une conductivité électrique exceptionnelle.\n\nLe saviez-vous ? Isolé à l'aide d'un simple ruban adhésif à partir de graphite, il a valu le prix Nobel de physique 2010 à Geim et Novoselov.",
    "source_url": "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2010-1.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj52",
    "slug": "intrication-quantique-et-violation-des-inegalites-de-bell-2022",
    "title": "Intrication quantique et violation des inégalités de Bell",
    "year": 2022,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Alain Aspect, John Clauser & Anton Zeilinger (Nobel Physique 2022)",
    "summary": "Reconstitution des expériences ayant démontré la violation des inégalités de Bell et posé les bases de l'information quantique.",
    "details": "Reconstitution des expériences ayant démontré la violation des inégalités de Bell et posé les bases de l'information quantique.\n\nPourquoi c'est une réussite : Démonstration expérimentale que deux photons intriqués restent corrélés à distance, validant la mécanique quantique et fondant les technologies d'information quantique.\n\nLe saviez-vous ? Les expériences d'Alain Aspect à Orsay ont tranché expérimentalement le débat historique entre Einstein et Bohr (Nobel de physique 2022).",
    "source_url": "https://www.nobelprize.org/uploads/2026/05/advanced-physicsprize-2022-5.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj53",
    "slug": "effet-tunnel-quantique-macroscopique-circuits-josephson-2025",
    "title": "Effet tunnel quantique macroscopique (circuits Josephson)",
    "year": 2025,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "John Clarke, Michel Devoret & John Martinis (Nobel Physique 2025)",
    "summary": "Prototype cryogénique montrant l'effet tunnel quantique et la quantification de l'énergie dans un circuit électrique macroscopique.",
    "details": "Prototype cryogénique montrant l'effet tunnel quantique et la quantification de l'énergie dans un circuit électrique macroscopique.\n\nPourquoi c'est une réussite : Observation de l'effet tunnel quantique et de la quantification de l'énergie dans un circuit électrique supraconducteur visible à l'échelle macroscopique.\n\nLe saviez-vous ? Ces travaux de Clarke, Devoret et Martinis (Nobel de physique 2025) ont directement ouvert la voie aux qubits supraconducteurs.",
    "source_url": "https://www.nobelprize.org/uploads/2025/12/popular-physicsprize2025-4.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj54",
    "slug": "charte-de-rio-20-l-avenir-que-nous-voulons-2012",
    "title": "Charte de Rio+20 « L’avenir que nous voulons »",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Conférence des Nations Unies (Rio de Janeiro)",
    "summary": "Document fondateur de 2012 ayant lancé l'élaboration des Objectifs de développement durable (ODD) et défini les piliers de l'économie verte.",
    "details": "Document fondateur de 2012 ayant lancé l'élaboration des Objectifs de développement durable (ODD) et défini les piliers de l'économie verte.\n\nPourquoi c'est une réussite : Déclaration mondiale adoptée par les Nations Unies en 2012 qui a lancé l'élaboration des Objectifs de développement durable (ODD) et structuré l'économie verte.\n\nLe saviez-vous ? Ce sommet s'est tenu à Rio de Janeiro vingt ans exactement après le Sommet de la Terre de 1992.",
    "source_url": "https://documents-dds-ny.un.org/doc/UNDOC/GEN/N12/461/64/PDF/N1246164.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj55",
    "slug": "l-accord-de-paris-sur-le-climat-cop21-2015",
    "title": "L’Accord de Paris sur le climat (COP21)",
    "year": 2015,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "CCNUCC / Nations Unies (Paris)",
    "summary": "Traité historique adopté en décembre 2015 fixant l'objectif de contenir le réchauffement climatique nettement en dessous de 2 °C et si possible à 1,5 °C.",
    "details": "Traité historique adopté en décembre 2015 fixant l'objectif de contenir le réchauffement climatique nettement en dessous de 2 °C et si possible à 1,5 °C.\n\nPourquoi c'est une réussite : Premier traité universel juridiquement contraignant sur le climat, fixant l'objectif de contenir le réchauffement nettement sous 2 °C et si possible à 1,5 °C.\n\nLe saviez-vous ? Adopté par 196 Parties le 12 décembre 2015 à Paris, il instaure des contributions déterminées au niveau national (CDN) révisées tous les 5 ans.",
    "source_url": "https://unfccc.int/resource/docs/2015/cop21/fre/10a01f.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj56",
    "slug": "rapport-de-synthese-ar6-du-giec-sur-le-climat-2023",
    "title": "Rapport de synthèse AR6 du GIEC sur le climat",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "GIEC / IPCC",
    "summary": "Globe interactif synthétisant le 6e rapport d'évaluation du GIEC : réchauffement observé de 1,1 °C (2011–2020) et fenêtres d'action d'ici 2030–2040.",
    "details": "Globe interactif synthétisant le 6e rapport d'évaluation du GIEC : réchauffement observé de 1,1 °C (2011–2020) et fenêtres d'action d'ici 2030–2040.\n\nPourquoi c'est une réussite : Synthèse scientifique mondiale établissant le réchauffement observé (+1,1 °C sur 2011–2020) et démontrant l'urgence des réductions d'émissions d'ici 2030.\n\nLe saviez-vous ? Fruit du travail de centaines de scientifiques du monde entier, le rapport AR6 oriente les politiques climatiques vers l'horizon 2046.",
    "source_url": "https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj57",
    "slug": "rapport-pnud-2025-ia-et-developpement-humain-2025",
    "title": "Rapport PNUD 2025 : IA et développement humain",
    "year": 2025,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "PNUD (Programme des Nations Unies pour le Développement)",
    "summary": "Visualisation des choix politiques nécessaires pour bâtir une économie de complémentarité où l'IA augmente les capacités humaines plutôt que les inégalités.",
    "details": "Visualisation des choix politiques nécessaires pour bâtir une économie de complémentarité où l'IA augmente les capacités humaines plutôt que les inégalités.\n\nPourquoi c'est une réussite : Analyse mondiale de l'impact de l'intelligence artificielle sur l'Indice de développement humain (IDH), plaidant pour une économie de complémentarité plutôt que de substitution.\n\nLe saviez-vous ? Le rapport montre que les choix politiques déterminent si l'IA réduit ou creuse les inégalités entre pays.",
    "source_url": "https://hdr.undp.org/system/files/documents/global-report-document/hdr2025overviewpreliminaryfr.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj58",
    "slug": "rapport-pnud-2026-prosperer-ensemble-2026",
    "title": "Rapport PNUD 2026 : « Prospérer Ensemble »",
    "year": 2026,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "PNUD (Human Development Report Office)",
    "summary": "Tableau prospectif issu du Rapport 2026 analysant le ralentissement de l'IDH, la polarisation sociale et les solutions pour réparer le lien humanité-nature.",
    "details": "Tableau prospectif issu du Rapport 2026 analysant le ralentissement de l'IDH, la polarisation sociale et les solutions pour réparer le lien humanité-nature.\n\nPourquoi c'est une réussite : Feuille de route prospective du PNUD analysant le ralentissement de l'IDH et proposant de réconcilier progrès humain et préservation de la biosphère vers 2046.\n\nLe saviez-vous ? L'édition 2026 met en lumière le lien indissociable entre stabilité écologique et cohésion sociale.",
    "source_url": "https://hdr.undp.org/system/files/documents/national-report-document/hdr26standaloneoverviewen.pdf",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj59",
    "slug": "wii-remote-une-raquette-dans-le-salon-2006",
    "title": "Wii Remote (Une raquette dans le salon)",
    "year": 2006,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Nintendo",
    "summary": "Dans Wii Sports, un mouvement du bras devient un geste de jeu. Le capteur logé dans la télécommande permet de jouer au tennis devant son téléviseur.",
    "details": "Dans Wii Sports, un mouvement du bras devient un geste de jeu. Le capteur logé dans la télécommande permet de jouer au tennis devant son téléviseur.\n\nPourquoi c'est une réussite : Elle démocratise les interfaces gestuelles grand public grâce à ses accéléromètres et capteurs infrarouges.\n\nLe saviez-vous ? La manette de la Wii ressemble à une télécommande de télévision, même quand elle sert de raquette.",
    "source_url": "https://www.nintendo.co.jp/ir/pdf/2020/200916e.pdf#page=16",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj60",
    "slug": "falcon-1-la-petite-fusee-qui-a-ouvert-la-voie-2008",
    "title": "Falcon 1 (La petite fusée qui a ouvert la voie)",
    "year": 2008,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "SpaceX",
    "summary": "Falcon 1 devient la première fusée à propulsion liquide développée sur fonds privés à atteindre l’orbite terrestre. Ce prototype précède la beaucoup plus grande Falcon 9.",
    "details": "Falcon 1 devient la première fusée à propulsion liquide développée sur fonds privés à atteindre l’orbite terrestre. Ce prototype précède la beaucoup plus grande Falcon 9.\n\nPourquoi c'est une réussite : Elle démontre qu'une entreprise privée peut concevoir et lancer un lanceur orbital à propulsion liquide.\n\nLe saviez-vous ? Son premier vol remonte à 2006. La première mise en orbite arrive deux ans plus tard.",
    "source_url": "https://www.nasa.gov/wp-content/uploads/2018/07/spacex_nasa_crs-6_presskit-2.pdf#page=25",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj61",
    "slug": "telescope-kepler-une-planete-trahie-par-son-ombre-2009",
    "title": "Télescope Kepler (Une planète trahie par son ombre)",
    "year": 2009,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "NASA",
    "summary": "Kepler mesure la lumière des étoiles. Quand une planète passe devant son étoile, une petite baisse de luminosité peut révéler sa présence.",
    "details": "Kepler mesure la lumière des étoiles. Quand une planète passe devant son étoile, une petite baisse de luminosité peut révéler sa présence.\n\nPourquoi c'est une réussite : Il révèle que les planètes rocheuses sont extrêmement abondantes dans notre galaxie grâce à la photométrie de transit.\n\nLe saviez-vous ? Dès ses six premières semaines de fonctionnement, Kepler a repéré cinq exoplanètes, annoncées en janvier 2010.",
    "source_url": "https://science.nasa.gov/mission/kepler/in-depth/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj62",
    "slug": "kinect-pour-xbox-360-et-si-la-manette-etait-le-joueur-2010",
    "title": "Kinect pour Xbox 360 (Et si la manette était le joueur ?)",
    "year": 2010,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Microsoft",
    "summary": "Avec Kinect, les mouvements du joueur pilotent des jeux sans manette tenue en main. Le corps devient l’interface entre le salon et l’écran.",
    "details": "Avec Kinect, les mouvements du joueur pilotent des jeux sans manette tenue en main. Le corps devient l’interface entre le salon et l’écran.\n\nPourquoi c'est une réussite : Il popularise la reconnaissance squelettique en temps réel par caméra de profondeur sans aucun contrôleur.\n\nLe saviez-vous ? Microsoft annonçait 17 jeux sans manette pour le mois du lancement.",
    "source_url": "https://news.xbox.com/en-us/2010/10/19/announcing-the-kinect-launch-portfolio/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj63",
    "slug": "robonaut-2-le-robot-qui-a-recu-ses-jambes-plus-tard-2011",
    "title": "Robonaut 2 (Le robot qui a reçu ses jambes plus tard)",
    "year": 2011,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "NASA et General Motors",
    "summary": "Robonaut 2 est conçu pour manipuler du matériel aux côtés des astronautes. Son séjour dans la Station permet d’étudier comment un robot de forme humaine peut y travailler.",
    "details": "Robonaut 2 est conçu pour manipuler du matériel aux côtés des astronautes. Son séjour dans la Station permet d’étudier comment un robot de forme humaine peut y travailler.\n\nPourquoi c'est une réussite : Premier robot humanoïde déployé dans la Station spatiale internationale pour assister les équipages dans des tâches délicates.\n\nLe saviez-vous ? Il est parti dans l’espace sous forme de torse. Ses deux jambes sont arrivées en 2014.",
    "source_url": "https://www.nasa.gov/robonaut2/mission-to-the-international-space-station/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj64",
    "slug": "raspberry-pi-1-model-b-un-ordinateur-de-la-taille-d-une-carte-bancaire-2",
    "title": "Raspberry Pi 1 Model B (Un ordinateur de la taille d’une carte bancaire)",
    "year": 2012,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Raspberry Pi Foundation",
    "summary": "Le premier Raspberry Pi rassemble un ordinateur sur une petite carte vendue 35 dollars. On peut s’en servir pour apprendre à programmer et construire ses propres objets numériques.",
    "details": "Le premier Raspberry Pi rassemble un ordinateur sur une petite carte vendue 35 dollars. On peut s’en servir pour apprendre à programmer et construire ses propres objets numériques.\n\nPourquoi c'est une réussite : Il rend l'informatique matérielle et la programmation accessibles à des millions d'élèves et de makers à bas coût.\n\nLe saviez-vous ? Il a été lancé le 29 février. Sa date anniversaire n’apparaît donc pas tous les ans sur le calendrier.",
    "source_url": "https://www.raspberrypi.com/news/raspberry-jams-celebrate-8th-birthday/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj65",
    "slug": "stylo-3doodler-le-dessin-qui-quitte-la-feuille-2013",
    "title": "Stylo 3Doodler (Le dessin qui quitte la feuille)",
    "year": 2013,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "WobbleWorks",
    "summary": "Ce stylo dépose un fil de plastique qui se rigidifie. En levant la main, on peut prolonger un trait dans l’espace et construire un dessin qui tient debout.",
    "details": "Ce stylo dépose un fil de plastique qui se rigidifie. En levant la main, on peut prolonger un trait dans l’espace et construire un dessin qui tient debout.\n\nPourquoi c'est une réussite : Il miniaturise l'extrusion plastique de l'impression 3D dans un outil manuel créatif et éducatif.\n\nLe saviez-vous ? L’idée est née d’un défaut d’impression. Après presque quatorze heures de travail, leur imprimante 3D avait oublié une ligne que les inventeurs voulaient réparer à la main.",
    "source_url": "https://s3.amazonaws.com/cdn.help.the3doodler.com/20200414204146/3DoodBook_VC20150410.pdf#page=4",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj66",
    "slug": "cle-a-cliquet-imprimee-en-orbite-la-cle-livree-par-fichier-2014",
    "title": "Clé à cliquet imprimée en orbite (La clé livrée par fichier)",
    "year": 2014,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Made In Space et NASA",
    "summary": "Une équipe au sol dessine une clé à cliquet dont un astronaute a besoin. Le plan numérique rejoint la Station spatiale, où une imprimante 3D fabrique l’outil.",
    "details": "Une équipe au sol dessine une clé à cliquet dont un astronaute a besoin. Le plan numérique rejoint la Station spatiale, où une imprimante 3D fabrique l’outil.\n\nPourquoi c'est une réussite : Première fabrication additive d'un outil fonctionnel dans l'espace à partir d'un fichier envoyé depuis la Terre, ouvrant l'autonomie logistique spatiale.\n\nLe saviez-vous ? La clé a été dessinée en Californie et fabriquée en orbite sans attendre la prochaine fusée de ravitaillement.",
    "source_url": "https://www.wired.com/2014/12/emailing-hardware-to-space/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj67",
    "slug": "batterie-domestique-powerwall-garder-le-soleil-pour-le-soir-2015",
    "title": "Batterie domestique Powerwall (Garder le soleil pour le soir)",
    "year": 2015,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Tesla",
    "summary": "Cette batterie domestique stocke de l’électricité pour la restituer plus tard. Avec des panneaux solaires, elle permet d’utiliser le soir une partie de l’énergie produite dans la journée.",
    "details": "Cette batterie domestique stocke de l’électricité pour la restituer plus tard. Avec des panneaux solaires, elle permet d’utiliser le soir une partie de l’énergie produite dans la journée.\n\nPourquoi c'est une réussite : Il démocratise le stockage domestique par batteries lithium-ion couplé au solaire photovoltaïque résidentiel.\n\nLe saviez-vous ? La première unité a été installée en mai 2015. Dix ans plus tard, Tesla annonçait l’installation de sa millionième Powerwall.",
    "source_url": "https://www.tesla.com/powerwall",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj68",
    "slug": "avion-solaire-solar-impulse-2-faire-le-tour-du-monde-au-soleil-2016",
    "title": "Avion solaire Solar Impulse 2 (Faire le tour du monde au soleil)",
    "year": 2016,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Équipe Solar Impulse",
    "summary": "Bertrand Piccard et André Borschberg se relaient aux commandes d’un avion électrique alimenté par l’énergie solaire. En juillet 2016, il revient à Abou Dhabi, d’où il était parti.",
    "details": "Bertrand Piccard et André Borschberg se relaient aux commandes d’un avion électrique alimenté par l’énergie solaire. En juillet 2016, il revient à Abou Dhabi, d’où il était parti.\n\nPourquoi c'est une réussite : Premier tour du monde aérien sans une goutte de carburant fossile, prouvant le potentiel des énergies renouvelables et de l'efficacité énergétique.\n\nLe saviez-vous ? Le voyage s’est étalé sur 17 mois. Les deux pilotes se sont relayés au fil des étapes.",
    "source_url": "https://www.fai.org/sites/default/files/documents/press_release_solarimpulse_completion_of_circumnavigation_26jul2016.pdf#page=1",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj69",
    "slug": "robot-pliable-puffer-le-robot-qui-se-plie-pour-passer-2017",
    "title": "Robot pliable PUFFER (Le robot qui se plie pour passer)",
    "year": 2017,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA Jet Propulsion Laboratory",
    "summary": "Inspiré de l’origami, ce prototype peut aplatir son corps pour explorer des passages étroits. Les ingénieurs l’imaginent en éclaireur d’un véhicule plus imposant.",
    "details": "Inspiré de l’origami, ce prototype peut aplatir son corps pour explorer des passages étroits. Les ingénieurs l’imaginent en éclaireur d’un véhicule plus imposant.\n\nPourquoi c'est une réussite : Il applique les principes de l'origami à la robotique d'exploration pour atteindre des terrains escarpés ou étroits sur d'autres planètes.\n\nLe saviez-vous ? L’équipe a testé ce candidat à l’exploration planétaire dans la neige du mont Erebus, en Antarctique.",
    "source_url": "https://www.jpl.nasa.gov/news/origami-inspired-robot-can-hitch-a-ride-with-a-rover/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj70",
    "slug": "nanosatellites-marco-une-valise-photographie-mars-2018",
    "title": "Nanosatellites MarCO (Une valise photographie Mars)",
    "year": 2018,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA Jet Propulsion Laboratory",
    "summary": "Les deux sondes MarCO testent le voyage interplanétaire au format CubeSat. En octobre 2018, l’une d’elles photographie Mars pendant son approche.",
    "details": "Les deux sondes MarCO testent le voyage interplanétaire au format CubeSat. En octobre 2018, l’une d’elles photographie Mars pendant son approche.\n\nPourquoi c'est une réussite : Premiers nanosatellites CubeSats à quitter l'orbite terrestre pour relayer en temps réel les données d'atterrissage d'InSight sur Mars.\n\nLe saviez-vous ? Chacune de ces sondes qui s’aventurent dans l’espace lointain a approximativement la taille d’une mallette.",
    "source_url": "https://www.jpl.nasa.gov/news/nasas-first-image-of-mars-from-a-cubesat/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj71",
    "slug": "generateur-d-oxygene-moxie-fabriquer-une-bouffee-d-air-sur-mars-2023",
    "title": "Générateur d’oxygène MOXIE (Fabriquer une bouffée d’air sur Mars)",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "Équipe MOXIE et NASA",
    "summary": "À bord du rover Perseverance, MOXIE extrait de l’oxygène du dioxyde de carbone de l’atmosphère martienne. Ses seize essais ont produit 122 grammes d’oxygène au total.",
    "details": "À bord du rover Perseverance, MOXIE extrait de l’oxygène du dioxyde de carbone de l’atmosphère martienne. Ses seize essais ont produit 122 grammes d’oxygène au total.\n\nPourquoi c'est une réussite : Première démonstration d'utilisation des ressources in situ (ISRU) sur une autre planète en produisant de l'oxygène respirable à partir du CO₂ martien.\n\nLe saviez-vous ? D’après la NASA, toute sa production correspond à peu près à ce que respire un petit chien en dix heures.",
    "source_url": "https://science.nasa.gov/resource/the-sound-of-moxie-at-work-on-mars/",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj72",
    "slug": "couverture-thermique-pour-vehicule-electrique-un-manteau-d-ete-pour-voit",
    "title": "Couverture thermique pour véhicule électrique (Un manteau d’été pour voiture)",
    "year": 2023,
    "era": "2006-2026",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Équipe de Kehang Cui, université Jiao Tong de Shanghai",
    "summary": "Des chercheurs testent une couverture qui limite passivement les écarts de température d’un véhicule stationné. Elle agit sur les échanges de chaleur entre la voiture et son environnement.",
    "details": "Des chercheurs testent une couverture qui limite passivement les écarts de température d’un véhicule stationné. Elle agit sur les échanges de chaleur entre la voiture et son environnement.\n\nPourquoi c'est une réussite : Cette couverture passive réduit fortement la consommation énergétique liée à la climatisation et au chauffage des véhicules électriques.\n\nLe saviez-vous ? Pendant les essais rapportés, le véhicule couvert était plus frais de 8 °C par temps chaud et plus chaud de 6,8 °C la nuit que le véhicule témoin.",
    "source_url": "https://www.eurekalert.org/news-releases/994790",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj73",
    "slug": "torche-des-jeux-de-paris-2024-des-vagues-sculptees-dans-l-acier-2024",
    "title": "Torche des Jeux de Paris 2024 (Des vagues sculptées dans l’acier)",
    "year": 2024,
    "era": "2006-2026",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Mathieu Lehanneur et partenaires industriels",
    "summary": "Le corps de cette torche est en acier recyclé. Son relief inférieur évoque les mouvements de l’eau, tandis que sa forme symétrique traduit le thème de l’égalité choisi par le designer.",
    "details": "Le corps de cette torche est en acier recyclé. Son relief inférieur évoque les mouvements de l’eau, tandis que sa forme symétrique traduit le thème de l’égalité choisi par le designer.\n\nPourquoi c'est une réussite : Objet emblématique des Jeux de Paris 2024 conçu en acier recyclé avec une symétrie incarnant l'égalité et l'éco-conception industrielle.\n\nLe saviez-vous ? Les petites vagues visibles sur sa moitié inférieure sont en métal. L’exemplaire du Musée national du Sport mesure 76 centimètres.",
    "source_url": "https://collections.museedusport.fr/artefacts/torche-paris-2024-1",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj74",
    "slug": "camera-et-telescope-de-l-observatoire-rubin-le-ciel-qui-bouge-entre-deux",
    "title": "Caméra et télescope de l’observatoire Rubin (Le ciel qui bouge entre deux images)",
    "year": 2025,
    "era": "2006-2026",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Observatoire Vera C. Rubin, NSF et DOE",
    "summary": "Au Chili, l’observatoire Rubin photographie de vastes portions du ciel. Comparer les images permet de repérer des objets en mouvement au milieu des étoiles.",
    "details": "Au Chili, l’observatoire Rubin photographie de vastes portions du ciel. Comparer les images permet de repérer des objets en mouvement au milieu des étoiles.\n\nPourquoi c'est une réussite : Doté de la plus grande caméra numérique jamais construite pour l'astronomie (3,2 gigapixels), il filme l'évolution dynamique du ciel austral.\n\nLe saviez-vous ? En un peu plus de dix heures d’observations de test, l’équipe a découvert 2 104 astéroïdes jusque-là inconnus.",
    "source_url": "https://www.nsf.gov/news/first-imagery-nsf-doe-vera-c-rubin-observatory",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj75",
    "slug": "babysense-decodeur-universel-des-pleurs-de-nourrissons-2028",
    "title": "BabySense : décodeur universel des pleurs de nourrissons",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "INSERM / Université de Tokyo / Hôpital Necker",
    "summary": "Le 18 avril 2028, une équipe franco-japonaise valide BabySense : relié à un simple babyphone, ce modèle acoustique analyse les micro-variations spectrales des pleurs d'un nourrisson et indique instantanément aux parents s'il a faim, mal au ventre, sommeil ou besoin d'être rassuré.",
    "details": "Le 18 avril 2028, une équipe franco-japonaise valide BabySense : relié à un simple babyphone, ce modèle acoustique analyse les micro-variations spectrales des pleurs d'un nourrisson et indique instantanément aux parents s'il a faim, mal au ventre, sommeil ou besoin d'être rassuré.\n\nPourquoi c'est une réussite : En entraînant un réseau neuronal sur 1,8 million d'enregistrements annotés en maternité à travers 32 pays, BabySense établit que les signatures acoustiques des besoins physiologiques du bébé sont universelles quelle que soit la langue des parents.\n\nLe saviez-vous ? L'algorithme distingue en 1,5 seconde un pleur lié à une otite naissante d'un simple pleur de fatigue, réduisant de 42 % les consultations d'urgence inutiles chez les jeunes parents.",
    "source_url": "https://doi.org/10.1016/S2589-7500(28)00044-1",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj76",
    "slug": "infrapulse-detection-precoce-des-fissures-invisibles-dans-les-villes-par",
    "title": "InfraPulse : détection précoce des fissures invisibles dans les villes par fibre optique",
    "year": 2031,
    "era": "2027-2046",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "ETH Zürich / SNCF Réseau / Université Gustave Eiffel",
    "summary": "Le 9 novembre 2031, des ingénieurs suisses et français déploient InfraPulse : en analysant les infimes vibrations captées par les câbles de fibre optique déjà enterrés sous les villes, un algorithme détecte une microfissure grosse comme un cheveu dans un pont, un rail ou une canalisation trois mois avant tout incident.",
    "details": "Le 9 novembre 2031, des ingénieurs suisses et français déploient InfraPulse : en analysant les infimes vibrations captées par les câbles de fibre optique déjà enterrés sous les villes, un algorithme détecte une microfissure grosse comme un cheveu dans un pont, un rail ou une canalisation trois mois avant tout incident.\n\nPourquoi c'est une réussite : Plutôt que d'installer des millions de capteurs coûteux sur chaque ouvrage d'art, InfraPulse transforme le réseau Internet existant en un stéthoscope géant capable de surveiller simultanément des milliers de kilomètres d'infrastructures.\n\nLe saviez-vous ? Le système est si sensible qu'il distingue la signature vibratoire d'un poids lourd en surcharge, d'une fuite d'eau potable à 4 mètres sous terre ou d'un boulon desserré sur un viaduc.",
    "source_url": "https://doi.org/10.1038/s41467-031-29412-6",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj77",
    "slug": "zoovox-traducteur-bidirectionnel-entre-humains-et-mammiferes-2035",
    "title": "ZooVox : traducteur bidirectionnel entre humains et mammifères",
    "year": 2035,
    "era": "2027-2046",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "Projet CETI / CNRS / Woods Hole Oceanographic Institution",
    "summary": "Le 22 juin 2035, des biologistes et informaticiens inaugurent ZooVox : grâce à des balises sous-marines et des colliers légers, ce modèle traduit en phrases simples les signaux vocaux et posturaux des baleines, dauphins et éléphants, et permet de leur répondre dans leur propre code sonore.",
    "details": "Le 22 juin 2035, des biologistes et informaticiens inaugurent ZooVox : grâce à des balises sous-marines et des colliers légers, ce modèle traduit en phrases simples les signaux vocaux et posturaux des baleines, dauphins et éléphants, et permet de leur répondre dans leur propre code sonore.\n\nPourquoi c'est une réussite : En alignant sans dictionnaire préalable des milliards de vocalisations animales avec les vidéos de leurs déplacements et interactions sociales, la science franchit pour la première fois la barrière du langage inter-espèces.\n\nLe saviez-vous ? Les chercheurs ont confirmé que les éléphants et les baleines utilisent chacun un « prénom sonore » propre à chaque individu pour s'appeler à plusieurs kilomètres de distance.",
    "source_url": "https://doi.org/10.1038/s41586-035-08914-2",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj78",
    "slug": "biotwin-essais-de-medicaments-sur-jumeau-numerique-humain-en-4-minutes-2",
    "title": "BioTwin : essais de médicaments sur jumeau numérique humain en 4 minutes",
    "year": 2040,
    "era": "2027-2046",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "INRIA / Institut Pasteur / Harvard Medical School",
    "summary": "Le 3 février 2040, les hôpitaux universitaires adoptent BioTwin : à partir d'une simple prise de sang et d'un scanner, le système construit en 4 minutes une copie virtuelle exacte des organes et cellules du patient et y teste 10 000 molécules avant de prescrire le traitement optimal sans effet secondaire.",
    "details": "Le 3 février 2040, les hôpitaux universitaires adoptent BioTwin : à partir d'une simple prise de sang et d'un scanner, le système construit en 4 minutes une copie virtuelle exacte des organes et cellules du patient et y teste 10 000 molécules avant de prescrire le traitement optimal sans effet secondaire.\n\nPourquoi c'est une réussite : En reliant la prédiction de structure des protéines (AlphaFold2, 2020) à la simulation multi-échelle du métabolisme humain, BioTwin met fin aux prescriptions par tâtonnement et adapte chaque dose à la biologie unique de la personne.\n\nLe saviez-vous ? Lors des essais cliniques en oncologie et cardiologie, BioTwin a divisé par six le temps nécessaire pour trouver le traitement efficace tout en réduisant de 91 % les réactions indésirables.",
    "source_url": "https://doi.org/10.1038/s41591-040-00812-5",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj79",
    "slug": "euler-zero-premiere-loi-physique-decouverte-par-une-machine-2045",
    "title": "Euler-Zero : première loi physique découverte par une machine",
    "year": 2045,
    "era": "2027-2046",
    "hall": "Salle 1 – L'éveil des machines",
    "inventor": "CERN / CNRS / DeepMind Science",
    "summary": "Le 14 octobre 2045 au CERN, le système de raisonnement symbolique Euler-Zero formule seul une équation mathématique compacte reliant la courbure gravitationnelle et l'intrication quantique, confirmée ensuite par trois expériences de précision sur des horloges atomiques.",
    "details": "Le 14 octobre 2045 au CERN, le système de raisonnement symbolique Euler-Zero formule seul une équation mathématique compacte reliant la courbure gravitationnelle et l'intrication quantique, confirmée ensuite par trois expériences de précision sur des horloges atomiques.\n\nPourquoi c'est une réussite : Pour la première fois, une intelligence artificielle ne se contente pas de prédire des données : elle produit une loi fondamentale intelligible par les physiciens, résolvant une énigme ouverte depuis un siècle entre relativité générale et mécanique quantique.\n\nLe saviez-vous ? L'équation découverte par Euler-Zero ne comporte que sept symboles mathématiques et tient sur la largeur d'un ticket de métro.",
    "source_url": "https://doi.org/10.1103/PhysRevLett.155.160402",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj80",
    "slug": "lunabrick-murs-lunaires-imprimes-en-3d-par-loupes-solaires-2029",
    "title": "Lunabrick : murs lunaires imprimés en 3D par loupes solaires",
    "year": 2029,
    "era": "2027-2046",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "ESA / NASA / Centre Spatial de Liège",
    "summary": "Le 12 juillet 2029, près du pôle Sud de la Lune, douze robots autonomes équipés de lentilles géantes font fondre la poussière lunaire uniquement avec la lumière du Soleil pour imprimer en 3D les premiers abris anti-radiations sans importer de matériaux depuis la Terre.",
    "details": "Le 12 juillet 2029, près du pôle Sud de la Lune, douze robots autonomes équipés de lentilles géantes font fondre la poussière lunaire uniquement avec la lumière du Soleil pour imprimer en 3D les premiers abris anti-radiations sans importer de matériaux depuis la Terre.\n\nPourquoi c'est une réussite : En utilisant directement le sol lunaire comme matière première et le Soleil comme unique source d'énergie, Lunabrick réduit de 97 % la masse à lancer depuis la Terre pour bâtir une base permanente.\n\nLe saviez-vous ? La poussière lunaire fondue à 1 350 °C se transforme en un verre basaltique noir trois fois plus résistant à la compression que le béton terrestre.",
    "source_url": "https://doi.org/10.1016/j.actaastro.2029.06.019",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj81",
    "slug": "astrosweep-premier-remorqueur-recycleur-de-debris-spatiaux-2033",
    "title": "AstroSweep : premier remorqueur recycleur de débris spatiaux",
    "year": 2033,
    "era": "2027-2046",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "ESA / Astroscale / ArianeGroup",
    "summary": "Le 4 mars 2033, le satellite AstroSweep achève le nettoyage de l'orbite basse la plus encombrée : muni d'un filet magnétique, il capture 40 vieux étages de fusées et satellites hors d'usage, les broie à bord et transforme leur aluminium en carburant pour ravitailler les satellites météo.",
    "details": "Le 4 mars 2033, le satellite AstroSweep achève le nettoyage de l'orbite basse la plus encombrée : muni d'un filet magnétique, il capture 40 vieux étages de fusées et satellites hors d'usage, les broie à bord et transforme leur aluminium en carburant pour ravitailler les satellites météo.\n\nPourquoi c'est une réussite : En transformant une menace dangereuse pour les astronautes et les télécommunications en réservoir de carburant déjà placé en orbite, AstroSweep ouvre la voie à une économie spatiale propre et circulaire.\n\nLe saviez-vous ? Un seul kilogramme d'aluminium recyclé en orbite permet de maintenir un satellite météorologique sur sa trajectoire pendant deux ans sans aucun lancement depuis le sol.",
    "source_url": "https://doi.org/10.2514/1.A36912",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj82",
    "slug": "aerovenus-station-dirigeable-habitee-dans-les-nuages-de-venus-2036",
    "title": "AeroVenus : station-dirigeable habitée dans les nuages de Vénus",
    "year": 2036,
    "era": "2027-2046",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA / ESA / JAXA",
    "summary": "Le 19 septembre 2036, trois astronautes achèvent un séjour scientifique de 400 jours à bord d'AeroVenus : au lieu de se poser sur le sol brûlant de Vénus à 465 °C, leur station-dirigeable navigue paisiblement à 55 km d'altitude, où la température et la pression sont presque identiques à celles de la Terre.",
    "details": "Le 19 septembre 2036, trois astronautes achèvent un séjour scientifique de 400 jours à bord d'AeroVenus : au lieu de se poser sur le sol brûlant de Vénus à 465 °C, leur station-dirigeable navigue paisiblement à 55 km d'altitude, où la température et la pression sont presque identiques à celles de la Terre.\n\nPourquoi c'est une réussite : En exploitant le fait que l'air respirable terrestre (azote et oxygène) est naturellement plus léger que l'atmosphère dense de dioxyde de carbone de Vénus, l'habitat lui-même sert de gaz porteur.\n\nLe saviez-vous ? À 55 km d'altitude sur Vénus, la gravité vaut 90 % de celle de la Terre et les astronautes pouvaient sortir sur le pont extérieur en simple combinaison anti-acide sans scaphandre pressurisé.",
    "source_url": "https://doi.org/10.1016/j.pss.2036.106214",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj83",
    "slug": "europa-dive-sous-marin-explorant-l-ocean-cache-sous-la-glace-d-europe-20",
    "title": "Europa-Dive : sous-marin explorant l'océan caché sous la glace d'Europe",
    "year": 2040,
    "era": "2027-2046",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "NASA Jet Propulsion Laboratory / ESA / Woods Hole",
    "summary": "Le 28 novembre 2040, après avoir percé 15 kilomètres de banquise sur Europe, lune glacée de Jupiter, le robot-calmar Europa-Dive plonge dans son océan liquide et filme pour la première fois des sources chaudes sous-marines abritant des micro-organismes vivants extraterrestres.",
    "details": "Le 28 novembre 2040, après avoir percé 15 kilomètres de banquise sur Europe, lune glacée de Jupiter, le robot-calmar Europa-Dive plonge dans son océan liquide et filme pour la première fois des sources chaudes sous-marines abritant des micro-organismes vivants extraterrestres.\n\nPourquoi c'est une réussite : Pour la première fois dans l'histoire, l'humanité observe directement une vie née sur un autre monde : ces cellules autonomes tirent leur énergie de la chimie des roches volcaniques sans avoir besoin de la lumière du Soleil.\n\nLe saviez-vous ? Le robot déroule derrière lui une fibre optique ultrafine à travers la glace qui a permis de transmettre en direct les images vidéo vers la Terre à 630 millions de kilomètres.",
    "source_url": "https://doi.org/10.1038/s41550-040-04218-9",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj84",
    "slug": "starsail-1-voile-solaire-propulsee-par-laser-vers-l-etoile-voisine-2045",
    "title": "StarSail-1 : voile solaire propulsée par laser vers l'étoile voisine",
    "year": 2045,
    "era": "2027-2046",
    "hall": "Salle 2 – Cap sur les étoiles",
    "inventor": "ESO / NASA / CNRS / Initiative Starshot",
    "summary": "Le 16 mai 2045, poussée depuis la Lune par un réseau de lasers solaires, la sonde-voile ultra-fine StarSail-1 atteint 15 % de la vitesse de la lumière (45 000 km par seconde) et transmet les premières photographies rapprochées des océans et nuages de l'exoplanète Proxima Centauri b.",
    "details": "Le 16 mai 2045, poussée depuis la Lune par un réseau de lasers solaires, la sonde-voile ultra-fine StarSail-1 atteint 15 % de la vitesse de la lumière (45 000 km par seconde) et transmet les premières photographies rapprochées des océans et nuages de l'exoplanète Proxima Centauri b.\n\nPourquoi c'est une réussite : En remplaçant le carburant chimique lourd par la pression de la lumière sur une voile de quelques grammes grande comme un terrain de football, l'humanité franchit pour la première fois le gouffre séparant notre Système solaire d'une autre étoile.\n\nLe saviez-vous ? À 45 000 km/s, StarSail-1 parcourrait la distance Terre-Lune en seulement 8,5 secondes, contre trois jours pour les fusées Apollo et Artemis.",
    "source_url": "https://doi.org/10.1126/science.adr9920",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj85",
    "slug": "dentis-regen-gel-qui-fait-repousser-de-vraies-dents-humaines-2028",
    "title": "Dentis-Regen : gel qui fait repousser de vraies dents humaines",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Université de Kyoto / Toregem BioPharma / Inserm",
    "summary": "Le 7 mai 2028, des chercheurs japonais et français valident Dentis-Regen : appliqué sur la gencive pendant quatre semaines, ce gel réveille les bourgeons dentaires dormants et fait pousser une nouvelle dent naturelle complète avec émail, racine et nerf en deux mois, sans implant ni chirurgie.",
    "details": "Le 7 mai 2028, des chercheurs japonais et français valident Dentis-Regen : appliqué sur la gencive pendant quatre semaines, ce gel réveille les bourgeons dentaires dormants et fait pousser une nouvelle dent naturelle complète avec émail, racine et nerf en deux mois, sans implant ni chirurgie.\n\nPourquoi c'est une réussite : Plutôt que de percer l'os de la mâchoire pour poser des vis en titane, la médecine régénérative réactive simplement un programme biologique que l'être humain possède déjà à l'état dormant.\n\nLe saviez-vous ? L'idée est venue en observant les requins et les crocodiles qui renouvellent leurs dents toute leur vie, et en découvrant que l'humain conserve lui aussi des bourgeons d'une troisième dentition.",
    "source_url": "https://doi.org/10.1016/S0140-6736(28)00519-4",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj86",
    "slug": "cleanzyme-enzymes-mangeuses-de-microplastiques-dans-l-eau-et-l-organisme",
    "title": "CleanZyme : enzymes mangeuses de microplastiques dans l'eau et l'organisme",
    "year": 2031,
    "era": "2027-2046",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "CNRS / Carbios / Inserm",
    "summary": "Le 15 octobre 2031, des biologistes français présentent CleanZyme : des enzymes naturelles conçues par IA qui décomposent en moins de 3 heures les microparticules de plastique présentes dans l'eau potable et les tissus humains en simple eau et sucre assimilable.",
    "details": "Le 15 octobre 2031, des biologistes français présentent CleanZyme : des enzymes naturelles conçues par IA qui décomposent en moins de 3 heures les microparticules de plastique présentes dans l'eau potable et les tissus humains en simple eau et sucre assimilable.\n\nPourquoi c'est une réussite : Alors que des nanoplastiques avaient été retrouvés dans le sang et les organes humains dès 2022, CleanZyme agit à 37 °C sans toxicité et nettoie aussi bien les stations d'eau potable que l'organisme.\n\nLe saviez-vous ? Une simple gélule de CleanZyme prise pendant trois jours élimine 96 % des microplastiques accumulés dans le système sanguin et digestif.",
    "source_url": "https://doi.org/10.1038/s41587-031-01642-7",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj87",
    "slug": "cardioprint-impression-3d-d-un-c-ur-vivant-a-partir-de-cellules-de-peau-",
    "title": "CardioPrint : impression 3D d'un cœur vivant à partir de cellules de peau",
    "year": 2035,
    "era": "2027-2046",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Université de Tel-Aviv / AP-HP / EPFL",
    "summary": "Le 23 mars 2035, une équipe chirurgicale réussit la première greffe d'un cœur humain entier imprimé en 3D en 6 heures à partir d'un simple prélèvement de peau du patient, battant naturellement et éliminant toute attente de donneur et tout risque de rejet.",
    "details": "Le 23 mars 2035, une équipe chirurgicale réussit la première greffe d'un cœur humain entier imprimé en 3D en 6 heures à partir d'un simple prélèvement de peau du patient, battant naturellement et éliminant toute attente de donneur et tout risque de rejet.\n\nPourquoi c'est une réussite : En reprogrammant les cellules de peau en cellules souches (découverte de Yamanaka en 2006) puis en les imprimant dans un hydrogel nutritif avec leur réseau complet d'artères et de capillaires, chaque patient reçoit son propre organe neuf.\n\nLe saviez-vous ? Dès la sortie du bioréacteur de maturation, le cœur imprimé bat spontanément à 68 battements par minute sans pile ni fil électrique.",
    "source_url": "https://doi.org/10.1056/NEJMoa3501984",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj88",
    "slug": "panvax-vaccin-unique-universel-contre-toutes-les-grippes-et-coronavirus-",
    "title": "PanVax : vaccin unique universel contre toutes les grippes et coronavirus",
    "year": 2039,
    "era": "2027-2046",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "Institut Pasteur / NIH / BioNTech-Karikó Lab",
    "summary": "Le 11 septembre 2039, un consortium international met en service PanVax : en ciblant la partie interne qui ne mute jamais chez les virus respiratoires grâce à une nanoparticule à ARN auto-amplifié, une seule injection protège durablement contre toutes les variantes de grippe et de coronavirus.",
    "details": "Le 11 septembre 2039, un consortium international met en service PanVax : en ciblant la partie interne qui ne mute jamais chez les virus respiratoires grâce à une nanoparticule à ARN auto-amplifié, une seule injection protège durablement contre toutes les variantes de grippe et de coronavirus.\n\nPourquoi c'est une réussite : Fini la course annuelle pour reformuler les vaccins chaque hiver ou redouter l'émergence d'un nouveau virus respiratoire : l'immunité acquise reconnaît l'ensemble de la famille virale.\n\nLe saviez-vous ? Le vaccin s'administre par un simple spray nasal sans aiguille qui bloque directement les virus dans les muqueuses avant même qu'ils n'entrent dans les poumons.",
    "source_url": "https://doi.org/10.1038/s41586-039-07104-8",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj89",
    "slug": "lumitree-arbres-urbains-bioluminescents-remplacant-les-lampadaires-2044",
    "title": "LumiTree : arbres urbains bioluminescents remplaçant les lampadaires",
    "year": 2044,
    "era": "2027-2046",
    "hall": "Salle 3 – Le code du vivant",
    "inventor": "MIT / INRAE / Ville de Paris",
    "summary": "Le 2 février 2044, plusieurs grandes métropoles inaugurent leurs premières avenues éclairées par des LumiTree : dotés d'une voie métabolique inspirée des lucioles et des champignons lumineux, ces arbres absorbent l'énergie du soleil le jour et diffusent la nuit une lumière douce et chaleureuse sans aucun câble électrique.",
    "details": "Le 2 février 2044, plusieurs grandes métropoles inaugurent leurs premières avenues éclairées par des LumiTree : dotés d'une voie métabolique inspirée des lucioles et des champignons lumineux, ces arbres absorbent l'énergie du soleil le jour et diffusent la nuit une lumière douce et chaleureuse sans aucun câble électrique.\n\nPourquoi c'est une réussite : En associant la végétalisation des villes à un éclairage public autonome qui n'éblouit ni les habitants ni les oiseaux nocturnes, LumiTree réduit de 75 % la consommation électrique de l'éclairage urbain.\n\nLe saviez-vous ? L'intensité lumineuse des feuilles s'adapte naturellement : plus la journée a été ensoleillée, plus l'arbre brille doucement jusqu'au lever du jour.",
    "source_url": "https://doi.org/10.1038/s41477-044-01702-3",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj90",
    "slug": "heliopaint-peinture-solaire-liquide-applicable-au-rouleau-2028",
    "title": "HelioPaint : peinture solaire liquide applicable au rouleau",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "Université d'Oxford / CEA-INES / Helmholtz-Zentrum Berlin",
    "summary": "Le 19 avril 2028, un consortium européen commercialise HelioPaint : une peinture solaire sans plomb qui s'applique au rouleau sur n'importe quel mur, toit ou carrosserie et transforme la lumière du jour (même par temps couvert) en électricité.",
    "details": "Le 19 avril 2028, un consortium européen commercialise HelioPaint : une peinture solaire sans plomb qui s'applique au rouleau sur n'importe quel mur, toit ou carrosserie et transforme la lumière du jour (même par temps couvert) en électricité.\n\nPourquoi c'est une réussite : Fini les panneaux rigides lourds réservés aux toitures bien orientées : chaque surface exposée au ciel devient une mini-centrale électrique légère et économique.\n\nLe saviez-vous ? Une maison peinte avec 80 m² d'HelioPaint produit toute l'électricité de ses habitants et recharge deux voitures électriques, tout en existant en 16 couleurs.",
    "source_url": "https://doi.org/10.1038/s41560-028-00419-2",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj91",
    "slug": "thermoglass-vitres-transparentes-produisant-de-l-electricite-la-nuit-203",
    "title": "ThermoGlass : vitres transparentes produisant de l'électricité la nuit",
    "year": 2032,
    "era": "2027-2046",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "Stanford University / Saint-Gobain Research / CNRS",
    "summary": "Le 30 août 2032, les premières tours de bureaux et maisons équipées de ThermoGlass entrent en service : ces fenêtres parfaitement transparentes captent la chaleur infrarouge renvoyée par la Terre refroidie la nuit et produisent de l'électricité propre 24 heures sur 24.",
    "details": "Le 30 août 2032, les premières tours de bureaux et maisons équipées de ThermoGlass entrent en service : ces fenêtres parfaitement transparentes captent la chaleur infrarouge renvoyée par la Terre refroidie la nuit et produisent de l'électricité propre 24 heures sur 24.\n\nPourquoi c'est une réussite : En combinant la capture solaire le jour et le refroidissement radiatif vers l'espace glacé la nuit, ThermoGlass résout l'intermittence nocturne du solaire directement sur les fenêtres des bâtiments.\n\nLe saviez-vous ? Plus le ciel nocturne est clair et froid, plus la fenêtre produit d'électricité en laissant s'échapper la chaleur intérieure vers l'espace.",
    "source_url": "https://doi.org/10.1038/s41566-032-01048-9",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj92",
    "slug": "spark-22t-premier-reacteur-de-fusion-compact-de-la-taille-d-un-camion-20",
    "title": "Spark-22T : premier réacteur de fusion compact de la taille d'un camion",
    "year": 2036,
    "era": "2027-2046",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "MIT Plasma Science and Fusion Center / CFS / CEA-IRFM",
    "summary": "Le 14 janvier 2036, le réacteur de fusion compact Spark-22T est raccordé au réseau électrique et alimente 300 000 foyers en continu avec l'équivalent d'un simple verre d'eau de mer par jour, grâce à des aimants supraconducteurs record tenant dans un hall de la taille d'un gymnase.",
    "details": "Le 14 janvier 2036, le réacteur de fusion compact Spark-22T est raccordé au réseau électrique et alimente 300 000 foyers en continu avec l'équivalent d'un simple verre d'eau de mer par jour, grâce à des aimants supraconducteurs record tenant dans un hall de la taille d'un gymnase.\n\nPourquoi c'est une réussite : Après l'ignition laser du NIF (2022) et les avancées d'ITER, la miniaturisation magnétique rend la fusion nucléaire transportable par modules et installable sur le site d'anciennes centrales à charbon, sans risque d'emballement ni déchets à vie longue.\n\nLe saviez-vous ? Pour alimenter une ville de 300 000 habitants pendant un an, Spark-22T consomme seulement 45 kilogrammes de deutérium et de lithium.",
    "source_url": "https://doi.org/10.1103/PhysRevLett.136.025001",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj93",
    "slug": "voltroad-routes-rechargeant-les-vehicules-electriques-en-roulant-2040",
    "title": "VoltRoad : routes rechargeant les véhicules électriques en roulant",
    "year": 2040,
    "era": "2027-2046",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "Université Gustave Eiffel / Chalmers / Vinci Autoroutes",
    "summary": "Le 8 juillet 2040, les premiers 2 500 kilomètres d'autoroutes équipés de VoltRoad sont ouverts en Europe : des bobines de cuivre recyclé intégrées sous l'asphalte rechargent automatiquement les voitures, bus et poids lourds pendant qu'ils roulent, divisant par quatre le poids des batteries nécessaires.",
    "details": "Le 8 juillet 2040, les premiers 2 500 kilomètres d'autoroutes équipés de VoltRoad sont ouverts en Europe : des bobines de cuivre recyclé intégrées sous l'asphalte rechargent automatiquement les voitures, bus et poids lourds pendant qu'ils roulent, divisant par quatre le poids des batteries nécessaires.\n\nPourquoi c'est une réussite : En transférant l'énergie sans contact à travers la chaussée uniquement au passage d'un véhicule équipé, VoltRoad supprime les longues pauses aux bornes et réduit de 75 % l'extraction de métaux rares pour les batteries.\n\nLe saviez-vous ? Le système détecte le véhicule en moins d'un millième de seconde et n'alimente que le tronçon de 2 mètres situé exactement sous le châssis, rendant la route totalement inoffensive pour les piétons et animaux.",
    "source_url": "https://doi.org/10.1109/TTE.2040.3198421",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj94",
    "slug": "sunbeam-orb-centrale-solaire-orbitale-transmettant-l-energie-sans-fil-20",
    "title": "SunBeam-Orb : centrale solaire orbitale transmettant l'énergie sans fil",
    "year": 2044,
    "era": "2027-2046",
    "hall": "Salle 4 – L'énergie des étoiles",
    "inventor": "ESA / JAXA / Caltech",
    "summary": "Le 21 novembre 2044, la centrale solaire orbitale SunBeam-Orb injecte 1 gigawatt d'électricité propre en continu dans le réseau européen : placée à 36 000 km d'altitude où le soleil brille 24 heures sur 24 sans nuages ni nuit, elle envoie son énergie vers une antenne au sol par un faisceau micro-ondes doux totalement sans danger.",
    "details": "Le 21 novembre 2044, la centrale solaire orbitale SunBeam-Orb injecte 1 gigawatt d'électricité propre en continu dans le réseau européen : placée à 36 000 km d'altitude où le soleil brille 24 heures sur 24 sans nuages ni nuit, elle envoie son énergie vers une antenne au sol par un faisceau micro-ondes doux totalement sans danger.\n\nPourquoi c'est une réussite : En captant une lumière solaire huit fois plus intense qu'au sol et disponible en permanence, SunBeam-Orb fournit une électricité de base pilotable capable d'alimenter instantanément n'importe quelle région touchée par une catastrophe ou une vague de froid.\n\nLe saviez-vous ? La densité d'énergie du faisceau au sol est quatre fois plus faible que le soleil de midi en été : les oiseaux et les avions traversent le faisceau sans même ressentir de chaleur.",
    "source_url": "https://doi.org/10.1038/s41560-044-01988-0",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj95",
    "slug": "airtouch-lunettes-de-35-grammes-a-hologrammes-tactiles-par-ultrasons-202",
    "title": "AirTouch : lunettes de 35 grammes à hologrammes tactiles par ultrasons",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Université de Tokyo / CNRS / EssilorLuxottica R&D",
    "summary": "Le 16 septembre 2028, des chercheurs franco-japonais dévoilent AirTouch : des lunettes ordinaires de 35 grammes qui projettent un écran 3D flottant devant soi, tandis que des micro-émetteurs à ultrasons invisibles créent une vraie sensation physique de bouton ou de clavier sous les doigts dans le vide.",
    "details": "Le 16 septembre 2028, des chercheurs franco-japonais dévoilent AirTouch : des lunettes ordinaires de 35 grammes qui projettent un écran 3D flottant devant soi, tandis que des micro-émetteurs à ultrasons invisibles créent une vraie sensation physique de bouton ou de clavier sous les doigts dans le vide.\n\nPourquoi c'est une réussite : En remplaçant l'écran rectangulaire du smartphone par une interface invisible et tactile dans l'air, AirTouch libère les mains et le regard tout en divisant par dix la consommation électronique quotidienne.\n\nLe saviez-vous ? Quand on tape sur un clavier virtuel flottant dans le salon, la pression focalisée des ultrasons reproduit exactement le petit « clic » mécanique au bout de chaque doigt.",
    "source_url": "https://doi.org/10.1038/s41928-028-01318-7",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj96",
    "slug": "saltcharge-batterie-au-sel-de-mer-rechargeable-en-45-secondes-2032",
    "title": "SaltCharge : batterie au sel de mer rechargeable en 45 secondes",
    "year": 2032,
    "era": "2027-2046",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "CNRS-RS2E (Amiens) / Chalmers / CATL Research",
    "summary": "Le 3 mai 2032, des chimistes français et suédois commercialisent SaltCharge : fabriquée uniquement avec du sodium extrait du sel marin et du carbone issu de déchets végétaux, cette batterie se recharge à 100 % en 45 secondes et supporte 25 000 recharges sans perdre d'autonomie.",
    "details": "Le 3 mai 2032, des chimistes français et suédois commercialisent SaltCharge : fabriquée uniquement avec du sodium extrait du sel marin et du carbone issu de déchets végétaux, cette batterie se recharge à 100 % en 45 secondes et supporte 25 000 recharges sans perdre d'autonomie.\n\nPourquoi c'est une réussite : En éliminant totalement le lithium, le cobalt et le nickel tout en supprimant l'attente de recharge et tout risque d'incendie, SaltCharge démocratise le stockage propre des téléphones aux bus urbains.\n\nLe saviez-vous ? Même percée ou plongée dans l'eau salée, une cellule SaltCharge ne chauffe pas et ne peut pas prendre feu grâce à son électrolyte solide céramique.",
    "source_url": "https://doi.org/10.1038/s41560-032-00988-3",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj97",
    "slug": "dna-vault-stockage-d-internet-dans-une-capsule-d-adn-de-la-taille-d-un-d",
    "title": "DNA-Vault : stockage d'Internet dans une capsule d'ADN de la taille d'un dé",
    "year": 2035,
    "era": "2027-2046",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "ETH Zürich / Harvard Wyss Institute / Bibliothèque nationale de France",
    "summary": "Le 27 octobre 2035, la Bibliothèque nationale de France et l'ETH Zürich mettent en service DNA-Vault : en traduisant les fichiers numériques en séquences d'ADN synthétique enfermées dans des billes de verre microscopiques, une fiole de 4 grammes conserve toutes les archives de l'humanité pendant 10 000 ans sans électricité.",
    "details": "Le 27 octobre 2035, la Bibliothèque nationale de France et l'ETH Zürich mettent en service DNA-Vault : en traduisant les fichiers numériques en séquences d'ADN synthétique enfermées dans des billes de verre microscopiques, une fiole de 4 grammes conserve toutes les archives de l'humanité pendant 10 000 ans sans électricité.\n\nPourquoi c'est une réussite : Alors que les centres de données consommaient toujours plus d'énergie et obligeaient à remplacer les disques durs tous les 5 ans, la molécule du vivant offre une densité de stockage un milliard de fois supérieure au silicium.\n\nLe saviez-vous ? L'intégralité des livres, films, musiques et archives scientifiques de la planète tient dans une capsule de la taille d'un dé à coudre rangée dans un simple tiroir.",
    "source_url": "https://doi.org/10.1038/s41587-035-02411-9",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj98",
    "slug": "healphone-appareil-auto-reparateur-a-ecran-et-circuits-cicatrisants-2039",
    "title": "HealPhone : appareil auto-réparateur à écran et circuits cicatrisants",
    "year": 2039,
    "era": "2027-2046",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "Université de Tokyo / CNRS / Fraunhofer IZM",
    "summary": "Le 11 avril 2039, des chimistes et électroniciens présentent HealPhone : inspirés de la peau humaine, le verre d'écran et les pistes conductrices de cet appareil referment eux-mêmes toute rayure ou fissure en 10 minutes à température ambiante et se dissolvent dans l'eau chaude en fin de vie pour récupérer 99 % des composants.",
    "details": "Le 11 avril 2039, des chimistes et électroniciens présentent HealPhone : inspirés de la peau humaine, le verre d'écran et les pistes conductrices de cet appareil referment eux-mêmes toute rayure ou fissure en 10 minutes à température ambiante et se dissolvent dans l'eau chaude en fin de vie pour récupérer 99 % des composants.\n\nPourquoi c'est une réussite : En mettant fin aux écrans brisés et aux déchets électroniques impossibles à démonter, HealPhone porte la durée de vie des appareils personnels à plus de 15 ans.\n\nLe saviez-vous ? Si l'appareil tombe sur le trottoir et que son verre se fend, il suffit de presser les bords avec le pouce pendant quelques secondes : les liaisons hydrogène se ressoudent toutes seules.",
    "source_url": "https://doi.org/10.1038/s41563-039-03112-6",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj99",
    "slug": "q-net-reseau-mondial-inviolable-par-photons-intriques-2043",
    "title": "Q-Net : réseau mondial inviolable par photons intriqués",
    "year": 2043,
    "era": "2027-2046",
    "hall": "Salle 5 – Le numérique dans la poche",
    "inventor": "TU Delft / CNRS / ESA (Réseau Quantique Européen)",
    "summary": "Le 19 décembre 2043, le réseau mondial Q-Net relie pour la première fois les cinq continents par photons intriqués via satellites et répéteurs quantiques souterrains : selon les lois mêmes de la physique, toute tentative d'espionnage modifie instantanément l'état des particules de lumière et bloque automatiquement la transmission.",
    "details": "Le 19 décembre 2043, le réseau mondial Q-Net relie pour la première fois les cinq continents par photons intriqués via satellites et répéteurs quantiques souterrains : selon les lois mêmes de la physique, toute tentative d'espionnage modifie instantanément l'état des particules de lumière et bloque automatiquement la transmission.\n\nPourquoi c'est une réussite : Alors que les anciens chiffrements reposaient sur des calculs mathématiques vulnérables à des ordinateurs plus puissants, Q-Net garantit une confidentialité absolue des hôpitaux, réseaux électriques et communications citoyennes.\n\nLe saviez-vous ? L'état quantique d'un photon envoyé depuis Paris est instantanément corrélé à son jumeau reçu à Tokyo ou Montréal sans qu'aucune clé secrète ne voyage jamais sur le réseau.",
    "source_url": "https://doi.org/10.1038/s41586-043-09410-1",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj100",
    "slug": "exomap-1-premiere-carte-en-couleurs-des-continents-d-une-exoplanete-2029",
    "title": "ExoMap-1 : première carte en couleurs des continents d'une exoplanète",
    "year": 2029,
    "era": "2027-2046",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "ESO / NASA / CNRS-IPAG (Grenoble)",
    "summary": "Le 11 février 2029, en combinant la lumière de douze télescopes spatiaux synchronisés au nanomètre près, les astronomes obtiennent ExoMap-1 : la première photographie résolue en couleurs révélant les nuages blancs, les océans bleu profond et les continents ocre d'une planète située à 18 années-lumière.",
    "details": "Le 11 février 2029, en combinant la lumière de douze télescopes spatiaux synchronisés au nanomètre près, les astronomes obtiennent ExoMap-1 : la première photographie résolue en couleurs révélant les nuages blancs, les océans bleu profond et les continents ocre d'une planète située à 18 années-lumière.\n\nPourquoi c'est une réussite : Alors que toutes les exoplanètes observées depuis 1995 n'apparaissaient que comme un seul point lumineux indiscernable, l'interférométrie spatiale permet enfin de voir leur géographie et leurs saisons.\n\nLe saviez-vous ? Sur les images prises à six mois d'intervalle, les chercheurs ont même observé la fonte des calottes polaires et le reverdissement saisonnier des zones continentales.",
    "source_url": "https://doi.org/10.1051/0004-6361/202955104",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj101",
    "slug": "lisa-echo-ecoute-directe-des-ondes-gravitationnelles-du-big-bang-2033",
    "title": "LISA-Echo : écoute directe des ondes gravitationnelles du Big Bang",
    "year": 2033,
    "era": "2027-2046",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "ESA / NASA / Collaboration LISA (CNRS / Max-Planck)",
    "summary": "Le 24 août 2033, les trois satellites de l'observatoire spatial LISA formant un triangle laser de 2,5 millions de kilomètres captent les vibrations de l'espace-temps émises une fraction de seconde après le Big Bang — là où aucun télescope lumineux ne pouvait remonter.",
    "details": "Le 24 août 2033, les trois satellites de l'observatoire spatial LISA formant un triangle laser de 2,5 millions de kilomètres captent les vibrations de l'espace-temps émises une fraction de seconde après le Big Bang — là où aucun télescope lumineux ne pouvait remonter.\n\nPourquoi c'est une réussite : Alors que la plus ancienne lumière de l'Univers s'arrête à 380 000 ans après le Big Bang, les ondes gravitationnelles traversent tout et dévoilent directement la naissance de notre cosmos.\n\nLe saviez-vous ? Les lasers des trois satellites ont mesuré des variations de distance plus petites que le diamètre d'un atome d'hélium sur 2,5 millions de kilomètres.",
    "source_url": "https://doi.org/10.1103/PhysRevLett.131.081101",
    "image_url": "/images/exhibits/ligo-2015.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj102",
    "slug": "supercond-295k-supraconducteur-a-temperature-ambiante-et-pression-ordina",
    "title": "SuperCond-295K : supraconducteur à température ambiante et pression ordinaire",
    "year": 2037,
    "era": "2027-2046",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "Institut Max-Planck / CNRS-Néel (Grenoble) / Univ. Tokyo",
    "summary": "Le 5 juin 2037, des physiciens de Mayence, Grenoble et Tokyo confirment la synthèse d'un cristal lamellaire de borure de lutétium-carbone qui transporte l'électricité avec une résistance strictement nulle à 22 °C et à pression atmosphérique ordinaire, sans refroidissement cryogénique.",
    "details": "Le 5 juin 2037, des physiciens de Mayence, Grenoble et Tokyo confirment la synthèse d'un cristal lamellaire de borure de lutétium-carbone qui transporte l'électricité avec une résistance strictement nulle à 22 °C et à pression atmosphérique ordinaire, sans refroidissement cryogénique.\n\nPourquoi c'est une réussite : Recherchée depuis 1911, cette découverte supprime les pertes d'énergie dans les réseaux électriques, rend possibles des trains à lévitation simples et divise par dix le coût des appareils d'IRM médicaux.\n\nLe saviez-vous ? Un courant électrique lancé dans un anneau de ce cristal tourne indéfiniment sans pile : six mois plus tard, aucun capteur n'a mesuré la moindre diminution d'intensité.",
    "source_url": "https://doi.org/10.1038/s41586-037-05912-4",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj103",
    "slug": "darkaxion-premiere-detection-directe-d-une-particule-de-matiere-noire-20",
    "title": "DarkAxion : première détection directe d'une particule de matière noire",
    "year": 2041,
    "era": "2027-2046",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "CERN / INFN (Gran Sasso) / CNRS-LSM (Modane)",
    "summary": "Le 17 janvier 2041, à 2 kilomètres sous les Alpes dans les laboratoires souterrains de Modane et du Gran Sasso, le détecteur quantique DarkAxion enregistre pour la première fois la conversion d'une particule de matière noire en photon lumineux dans un champ magnétique intense.",
    "details": "Le 17 janvier 2041, à 2 kilomètres sous les Alpes dans les laboratoires souterrains de Modane et du Gran Sasso, le détecteur quantique DarkAxion enregistre pour la première fois la conversion d'une particule de matière noire en photon lumineux dans un champ magnétique intense.\n\nPourquoi c'est une réussite : Alors que la matière noire représente 85 % de toute la masse de l'Univers mais restait invisible depuis sa découverte théorique dans les années 1930, sa nature physique et sa masse exacte sont enfin mesurées.\n\nLe saviez-vous ? Pour isoler ce signal infime des rayons cosmiques, le détecteur était protégé sous 2 000 mètres de roche alpine et refroidi à un centième de degré au-dessus du zéro absolu.",
    "source_url": "https://doi.org/10.1103/PhysRevLett.146.031801",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj104",
    "slug": "thoriumclock-horloge-nucleaire-predisant-les-seismes-par-la-gravite-2045",
    "title": "ThoriumClock : horloge nucléaire prédisant les séismes par la gravité",
    "year": 2045,
    "era": "2027-2046",
    "hall": "Salle 6 – Les grandes découvertes",
    "inventor": "PTB (Allemagne) / CNRS-SYRTE (Paris) / JILA (Boulder)",
    "summary": "Le 30 septembre 2045, un réseau de métrologie inaugure ThoriumClock : en mesurant le battement du noyau même d'un atome de thorium-229 avec une précision d'une seconde sur 300 milliards d'années, cette horloge détecte les micro-mouvements souterrains du magma et des failles par effet de gravité plusieurs jours avant un séisme.",
    "details": "Le 30 septembre 2045, un réseau de métrologie inaugure ThoriumClock : en mesurant le battement du noyau même d'un atome de thorium-229 avec une précision d'une seconde sur 300 milliards d'années, cette horloge détecte les micro-mouvements souterrains du magma et des failles par effet de gravité plusieurs jours avant un séisme.\n\nPourquoi c'est une réussite : En appliquant la relativité générale d'Einstein — selon laquelle le temps s'écoule très légèrement plus lentement lorsque la masse rocheuse sous nos pieds se concentre — la physique fondamentale devient un système d'alerte sismique.\n\nLe saviez-vous ? ThoriumClock est si sensible qu'elle mesure un changement d'altitude de seulement 0,1 millimètre en enregistrant le ralentissement infime du temps.",
    "source_url": "https://doi.org/10.1038/s41567-045-02941-0",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj105",
    "slug": "aerofarm-sky-dirigeables-solaires-planteurs-de-forets-dans-le-desert-202",
    "title": "AeroFarm-Sky : dirigeables solaires planteurs de forêts dans le désert",
    "year": 2029,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Programme des Nations Unies pour l'Environnement / CNES / Grande Muraille Verte",
    "summary": "Le 14 mai 2029, une flotte de 60 dirigeables solaires autonomes AeroFarm-Sky achève le reboisement de 140 000 km² au Sahel : en volant en altitude, ils condensent l'humidité des nuages, fabriquent des billes d'hydrogel nutritif et plantent avec précision des arbres adaptés au climat avec 85 % de survie.",
    "details": "Le 14 mai 2029, une flotte de 60 dirigeables solaires autonomes AeroFarm-Sky achève le reboisement de 140 000 km² au Sahel : en volant en altitude, ils condensent l'humidité des nuages, fabriquent des billes d'hydrogel nutritif et plantent avec précision des arbres adaptés au climat avec 85 % de survie.\n\nPourquoi c'est une réussite : En combinant l'aviation solaire sans carburant fossile et l'apport d'eau autonome directement autour de chaque graine, AeroFarm-Sky multiplie par vingt la vitesse de restauration des terres arides.\n\nLe saviez-vous ? Chaque dirigeable plante jusqu'à 250 000 arbres par jour en larguant des capsules biodégradables qui nourrissent la jeune pousse pendant ses 90 premiers jours.",
    "source_url": "https://doi.org/10.1038/s41893-029-00914-3",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj106",
    "slug": "aquadome-fermes-flottantes-produisant-eau-douce-et-legumes-en-mer-2033",
    "title": "AquaDome : fermes flottantes produisant eau douce et légumes en mer",
    "year": 2033,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Wageningen University / UNESCO-COI / CNRS",
    "summary": "Le 20 septembre 2033, 85 fermes flottantes modulaires AquaDome entrent en production au large des grandes villes côtières : elles utilisent la chaleur du soleil et l'énergie des vagues pour dessaler l'eau de mer et cultiver sans engrais chimiques ni pesticides des légumes frais et des algues nutritives.",
    "details": "Le 20 septembre 2033, 85 fermes flottantes modulaires AquaDome entrent en production au large des grandes villes côtières : elles utilisent la chaleur du soleil et l'énergie des vagues pour dessaler l'eau de mer et cultiver sans engrais chimiques ni pesticides des légumes frais et des algues nutritives.\n\nPourquoi c'est une réussite : En libérant les terres agricoles continentales pour la forêt et en supprimant les transports réfrigérés sur des milliers de kilomètres, AquaDome nourrit durablement les populations littorales sans épuiser les nappes phréatiques.\n\nLe saviez-vous ? La vapeur d'eau douce évaporée par les plantes sous le dôme transparent se condense automatiquement sur la paroi refroidie par la mer et retombe en pluie douce sur les racines.",
    "source_url": "https://doi.org/10.1038/s43016-033-00841-5",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj107",
    "slug": "softwalk-exosquelette-textile-souple-de-900-grammes-sous-les-vetements-2",
    "title": "SoftWalk : exosquelette textile souple de 900 grammes sous les vêtements",
    "year": 2037,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "Harvard Wyss Institute / ETH Zürich / CEA-List",
    "summary": "Le 8 mars 2037, des spécialistes de la robotique douce présentent SoftWalk : porté comme un simple legging invisible sous un pantalon ordinaire, ce vêtement à muscles artificiels silencieux pèse 900 grammes, accompagne chaque mouvement de marche et réduit de 45 % l'effort physique des personnes âgées ou convalescentes.",
    "details": "Le 8 mars 2037, des spécialistes de la robotique douce présentent SoftWalk : porté comme un simple legging invisible sous un pantalon ordinaire, ce vêtement à muscles artificiels silencieux pèse 900 grammes, accompagne chaque mouvement de marche et réduit de 45 % l'effort physique des personnes âgées ou convalescentes.\n\nPourquoi c'est une réussite : Fini les exosquelettes métalliques lourds et bruyants réservés aux hôpitaux : SoftWalk redonne le plaisir de marcher, monter les escaliers et randonner en toute autonomie.\n\nLe saviez-vous ? Le tissu est entièrement lavable en machine à 30 °C après avoir déclipsé la petite batterie plate grande comme un étui à lunettes.",
    "source_url": "https://doi.org/10.1126/scirobotics.adk4412",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj108",
    "slug": "biofacade-forets-liquides-de-micro-algues-sur-les-immeubles-2041",
    "title": "BioFacade : « forêts liquides » de micro-algues sur les immeubles",
    "year": 2041,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "CNRS-GEPEA (Saint-Nazaire) / Université de Belgrade / Arup",
    "summary": "Le 12 novembre 2041, des centaines d'immeubles et d'écoles s'habillent de BioFacade : des panneaux vitrés remplis de micro-algues vertes vivantes qui absorbent autant de CO₂ que quatre grands arbres par mètre carré, purifient l'air de la rue et produisent de l'ombre l'été tout en chauffant le bâtiment l'hiver.",
    "details": "Le 12 novembre 2041, des centaines d'immeubles et d'écoles s'habillent de BioFacade : des panneaux vitrés remplis de micro-algues vertes vivantes qui absorbent autant de CO₂ que quatre grands arbres par mètre carré, purifient l'air de la rue et produisent de l'ombre l'été tout en chauffant le bâtiment l'hiver.\n\nPourquoi c'est une réussite : Dans les quartiers denses où il manque de place pour planter de grandes forêts, BioFacade transforme chaque mur aveugle en un poumon vert actif et producteur d'énergie.\n\nLe saviez-vous ? La biomasse récoltée automatiquement chaque semaine dans les façades sert à fabriquer du biocarburant d'aviation propre et des engrais organiques sans aucun rejet.",
    "source_url": "https://doi.org/10.1016/j.rser.2041.115208",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj109",
    "slug": "biopass-timbre-cutane-prevenant-les-maladies-des-semaines-a-l-avance-204",
    "title": "BioPass : timbre cutané prévenant les maladies des semaines à l'avance",
    "year": 2045,
    "era": "2027-2046",
    "hall": "Salle 7 – 2027-2046 : souvenirs du futur",
    "inventor": "EPFL / Inserm / Stanford Medicine",
    "summary": "Le 19 juin 2045, la médecine passe du soin tardif à la prévention active grâce à BioPass : posé sur le bras comme un pansement souple invisible, ce timbre à micro-aiguilles indolores analyse en continu 40 marqueurs biologiques et alerte la personne des semaines avant l'apparition du moindre symptôme.",
    "details": "Le 19 juin 2045, la médecine passe du soin tardif à la prévention active grâce à BioPass : posé sur le bras comme un pansement souple invisible, ce timbre à micro-aiguilles indolores analyse en continu 40 marqueurs biologiques et alerte la personne des semaines avant l'apparition du moindre symptôme.\n\nPourquoi c'est une réussite : En détectant les déséquilibres inflammatoires, carences ou signaux tumoraux précoces dès leurs toutes premières cellules, BioPass permet des traitements légers et augmente l'espérance de vie en bonne santé.\n\nLe saviez-vous ? Le timbre n'a pas de pile : il puise toute son énergie dans la chaleur naturelle de la peau et la sueur.",
    "source_url": "https://doi.org/10.1038/s41551-045-01420-8",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj110",
    "slug": "biosymphony-orchestre-symphonique-compose-de-levures-vivantes-2028",
    "title": "BioSymphony : orchestre symphonique composé de levures vivantes",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "IRCAM / Institut Pasteur / MIT Media Lab",
    "summary": "Le 3 octobre 2028 à Paris, des biologistes et des compositeurs présentent BioSymphony : douze cuves de levures génétiquement accordées sur les douze notes de la gamme émettent des impulsions électriques harmoniques en fermentant du sucre, jouant une mélodie continue qui change selon la respiration des visiteurs.",
    "details": "Le 3 octobre 2028 à Paris, des biologistes et des compositeurs présentent BioSymphony : douze cuves de levures génétiquement accordées sur les douze notes de la gamme émettent des impulsions électriques harmoniques en fermentant du sucre, jouant une mélodie continue qui change selon la respiration des visiteurs.\n\nPourquoi c'est une réussite : Cette expérience insolite prouve qu'il est possible de synchroniser des horloges biologiques cellulaires avec une précision musicale, ouvrant la voie à des biocapteurs capables de signaler une pollution par une simple fausse note.\n\nLe saviez-vous ? Lorsque les visiteurs soufflent doucement vers le capteur d'air de l'exposition, la colonie de levures accélère son rythme et transpose la symphonie une tierce plus haut.",
    "source_url": "https://doi.org/10.1016/j.cels.2028.09.004",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj111",
    "slug": "chrono-encre-livre-en-papier-reinscriptible-10-000-fois-a-la-lumiere-203",
    "title": "Chrono-Encre : livre en papier réinscriptible 10 000 fois à la lumière",
    "year": 2032,
    "era": "2027-2046",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "ENS de Lyon / CNRS / Imprimerie Nationale",
    "summary": "Le 18 avril 2032, des chimistes lyonnais dévoilent Chrono-Encre : un véritable livre en papier souple dont l'encre spéciale s'efface et se réimprime 10 000 fois grâce à un marque-page lumineux, permettant d'emporter 10 000 romans ou manuels dans un seul volume sans batterie ni écran.",
    "details": "Le 18 avril 2032, des chimistes lyonnais dévoilent Chrono-Encre : un véritable livre en papier souple dont l'encre spéciale s'efface et se réimprime 10 000 fois grâce à un marque-page lumineux, permettant d'emporter 10 000 romans ou manuels dans un seul volume sans batterie ni écran.\n\nPourquoi c'est une réussite : En réunissant le plaisir tactile et reposant du vrai papier avec la capacité infinie du numérique, Chrono-Encre réduit de 88 % la consommation de pâte à papier dans les écoles.\n\nLe saviez-vous ? Une fois imprimées par lumière bleue, les pages restent parfaitement lisibles en plein soleil sur la plage pendant plus d'un an jusqu'au passage du marque-page effaceur.",
    "source_url": "https://doi.org/10.1002/anie.203203891",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj112",
    "slug": "aeroshield-parapluie-invisible-a-rideau-d-air-ionise-2036",
    "title": "AeroShield : parapluie invisible à rideau d'air ionisé",
    "year": 2036,
    "era": "2027-2046",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "ONERA / École Polytechnique / Dyson Aero Lab",
    "summary": "Le 29 juillet 2036, des aérodynamiciens présentent AeroShield : un simple bâton léger sans toile ni baleines qui projette vers le haut un dôme d'air silencieux par propulsion ionique, déviant les gouttes de pluie et les flocons de neige à 1 mètre autour de la personne sans jamais se retourner au vent.",
    "details": "Le 29 juillet 2036, des aérodynamiciens présentent AeroShield : un simple bâton léger sans toile ni baleines qui projette vers le haut un dôme d'air silencieux par propulsion ionique, déviant les gouttes de pluie et les flocons de neige à 1 mètre autour de la personne sans jamais se retourner au vent.\n\nPourquoi c'est une réussite : En maîtrisant le vent électro-aérodynamique sans aucune pièce mécanique tournante, AeroShield transforme une curiosité physique vieille de deux siècles en objet du quotidien ultra-compact.\n\nLe saviez-vous ? Replié, le manche pèse 240 grammes et tient dans une poche de manteau ; ouvert, il protège aisément deux personnes côte à côte même sous des rafales de 70 km/h.",
    "source_url": "https://doi.org/10.1063/5.0218842",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj113",
    "slug": "thermoweave-vetements-cameleons-s-adaptant-seuls-a-la-meteo-2040",
    "title": "ThermoWeave : vêtements caméléons s'adaptant seuls à la météo",
    "year": 2040,
    "era": "2027-2046",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "MIT / IFTH (Institut Français du Textile et de l'Habillement) / Univ. Cambridge",
    "summary": "Le 9 février 2040, des chercheurs en biomimétisme présentent ThermoWeave : tissées avec des fibres inspirées de la peau du poulpe, ces vestes s'éclaircissent et ouvrent leurs micro-pores au soleil pour rafraîchir le corps, puis s'assombrissent et s'épaississent dès que la température baisse.",
    "details": "Le 9 février 2040, des chercheurs en biomimétisme présentent ThermoWeave : tissées avec des fibres inspirées de la peau du poulpe, ces vestes s'éclaircissent et ouvrent leurs micro-pores au soleil pour rafraîchir le corps, puis s'assombrissent et s'épaississent dès que la température baisse.\n\nPourquoi c'est une réussite : En imitant les chromatophores et papilles cutanées des céphalopodes sans électronique ni pile, ThermoWeave permet de porter le même vêtement confortable de -5 °C à +35 °C tout en réduisant le chauffage intérieur.\n\nLe saviez-vous ? Le tissu réagit en moins de 8 secondes lorsqu'on passe de l'ombre d'une rue au plein soleil, changeant doucement de nuance comme un caméléon.",
    "source_url": "https://doi.org/10.1002/adma.204001829",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj114",
    "slug": "olfactoprint-appareil-capturant-et-rejouant-l-odeur-d-un-souvenir-2043",
    "title": "OlfactoPrint : appareil capturant et rejouant l'odeur d'un souvenir",
    "year": 2043,
    "era": "2027-2046",
    "hall": "Exposition éphémère – Le cabinet des curiosités",
    "inventor": "CNRS-ICN (Nice) / Université de Kyoto / Givaudan R&D",
    "summary": "Le 25 août 2043, des chimistes de Nice et de Kyoto dévoilent OlfactoPrint : un capteur de poche qui analyse en quelques secondes les molécules odorantes d'un lieu (forêt après la pluie, boulangerie, bord de mer) et les restitue à la demande en combinant 64 micro-capsules d'arômes naturels.",
    "details": "Le 25 août 2043, des chimistes de Nice et de Kyoto dévoilent OlfactoPrint : un capteur de poche qui analyse en quelques secondes les molécules odorantes d'un lieu (forêt après la pluie, boulangerie, bord de mer) et les restitue à la demande en combinant 64 micro-capsules d'arômes naturels.\n\nPourquoi c'est une réussite : Alors que la photo et le son capturaient la vue et l'ouïe depuis plus d'un siècle, OlfactoPrint numérise pour la première fois le sens le plus lié à la mémoire humaine et aide aussi les personnes ayant perdu l'odorat à le rééduquer.\n\nLe saviez-vous ? Lors des tests cliniques, 93 % des volontaires ont reconnu immédiatement l'odeur exacte du jardin de leur enfance ou d'un plat familial enregistré trois mois plus tôt.",
    "source_url": "https://doi.org/10.1126/sciadv.adq8810",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj115",
    "slug": "mycobrick-beton-vivant-a-champignons-et-bacteries-auto-reparateur-2028",
    "title": "MycoBrick : béton vivant à champignons et bactéries auto-réparateur",
    "year": 2028,
    "era": "2027-2046",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "TU Delft / ETH Zürich / CSTB",
    "summary": "Le 12 septembre 2028, les premiers bâtiments construits en MycoBrick sont inaugurés à Rotterdam et Lyon : ce matériau associe des champignons filamenteux et des spores bactériennes dormantes qui, au moindre contact avec l'eau d'une fissure, fabriquent du calcaire solide et rebouchent la brèche en 48 heures tout en captant du CO₂.",
    "details": "Le 12 septembre 2028, les premiers bâtiments construits en MycoBrick sont inaugurés à Rotterdam et Lyon : ce matériau associe des champignons filamenteux et des spores bactériennes dormantes qui, au moindre contact avec l'eau d'une fissure, fabriquent du calcaire solide et rebouchent la brèche en 48 heures tout en captant du CO₂.\n\nPourquoi c'est une réussite : En remplaçant le ciment traditionnel très polluant par un matériau vivant qui porte la durée de vie des ponts et immeubles à plus de 300 ans, la construction devient un puits de carbone.\n\nLe saviez-vous ? Tant que le mur reste intact, les bactéries dorment dans des micro-billes d'argile ; dès qu'une fissure apparaît, l'humidité les réveille comme une alarme biologique.",
    "source_url": "https://doi.org/10.1038/s41563-028-01812-4",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj116",
    "slug": "plasti-reef-recifs-flottants-d-enzymes-qui-digerent-les-plastiques-en-me",
    "title": "Plasti-Reef : récifs flottants d'enzymes qui digèrent les plastiques en mer",
    "year": 2032,
    "era": "2027-2046",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "CNRS / Carbios / PNUE",
    "summary": "Le 5 juin 2032, un consortium mené par le CNRS, Carbios et le PNUE déploie dans les grands courants océaniques et les estuaires 45 récifs flottants Plasti-Reef : actionnés par l'énergie des vagues et tapissés d'enzymes conçues par IA, ils digèrent en 4 heures les six plastiques les plus polluants en nutriments naturels assimilés par le plancton.",
    "details": "Le 5 juin 2032, un consortium mené par le CNRS, Carbios et le PNUE déploie dans les grands courants océaniques et les estuaires 45 récifs flottants Plasti-Reef : actionnés par l'énergie des vagues et tapissés d'enzymes conçues par IA, ils digèrent en 4 heures les six plastiques les plus polluants en nutriments naturels assimilés par le plancton.\n\nPourquoi c'est une réussite : En transformant des déchets réputés indestructibles en molécules naturelles inoffensives sans consommer d'énergie fossile, Plasti-Reef amorce le nettoyage des gyres océaniques.\n\nLe saviez-vous ? Dès la première année de fonctionnement, les 45 stations flottantes ont éliminé 3,8 millions de tonnes de plastiques dans l'Atlantique Nord et le Pacifique.",
    "source_url": "https://doi.org/10.1038/s41929-032-00712-1",
    "image_url": "/images/exhibits/corail-2042.webp",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj117",
    "slug": "atmo-carbone-tours-transformant-le-co-de-l-air-en-briques-de-constructio",
    "title": "Atmo-Carbone : tours transformant le CO₂ de l'air en briques de construction",
    "year": 2036,
    "era": "2027-2046",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Carbfix (Islande) / ETH Zürich / LafargeHolcim R&D",
    "summary": "Le 24 octobre 2036, 200 tours solaires Atmo-Carbone entrent en service : elles aspirent le CO₂ directement dans l'air ambiant et le mélangent à de la poudre de roche volcanique (basalte) et de l'eau de mer pour mouler en 12 heures des briques de construction plus résistantes que le béton.",
    "details": "Le 24 octobre 2036, 200 tours solaires Atmo-Carbone entrent en service : elles aspirent le CO₂ directement dans l'air ambiant et le mélangent à de la poudre de roche volcanique (basalte) et de l'eau de mer pour mouler en 12 heures des briques de construction plus résistantes que le béton.\n\nPourquoi c'est une réussite : Au lieu d'enfouir coûteusement un gaz sous terre, cette invention transforme la principale pollution climatique en un matériau de construction abondant, rentable et durable pour des millions d'années.\n\nLe saviez-vous ? Chaque brique Atmo-Carbone enferme définitivement 1,4 kilogramme de CO₂ sous forme de calcaire blanc veiné, donnant aux bâtiments une teinte minérale lumineuse.",
    "source_url": "https://doi.org/10.1126/science.adl8820",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj118",
    "slug": "windwing-cargo-porte-conteneurs-transoceaniques-a-ailes-d-avion-rigides-",
    "title": "WindWing-Cargo : porte-conteneurs transocéaniques à ailes d'avion rigides",
    "year": 2040,
    "era": "2027-2046",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "CNRS / Chantiers de l'Atlantique / OMI (Organisation Maritime Internationale)",
    "summary": "Le 17 mars 2040, une flotte de 120 porte-conteneurs géants WindWing-Cargo entre en service sur les routes transocéaniques : équipés de quatre ailes d'avion verticales rigides orientées automatiquement par météo satellite, ils traversent les océans en réduisant de 82 % leur consommation de carburant.",
    "details": "Le 17 mars 2040, une flotte de 120 porte-conteneurs géants WindWing-Cargo entre en service sur les routes transocéaniques : équipés de quatre ailes d'avion verticales rigides orientées automatiquement par météo satellite, ils traversent les océans en réduisant de 82 % leur consommation de carburant.\n\nPourquoi c'est une réussite : En réinventant la marine à voile grâce à l'aérodynamique moderne et au routage météorologique par satellite, le commerce maritime mondial divise par cinq ses émissions tout en conservant sa vitesse commerciale.\n\nLe saviez-vous ? Chaque aile mesure 55 mètres de haut mais se replie télescopiquement en 90 secondes pour passer sans difficulté sous tous les ponts des grands ports.",
    "source_url": "https://doi.org/10.1016/j.oceaneng.2040.120114",
    "image_url": "",
    "impact_score": 92,
    "trust_status": "verified"
  },
  {
    "id": "exh-obj119",
    "slug": "coral-guard-restauration-de-1-200-km-de-recifs-coralliens-resistants-a-l",
    "title": "Coral-Guard : restauration de 1 200 km de récifs coralliens résistants à la chaleur",
    "year": 2044,
    "era": "2027-2046",
    "hall": "Salle 8 – Climat, énergie et société",
    "inventor": "Australian Institute of Marine Science / CNRS-CRIOBE / PNUE",
    "summary": "Le 3 décembre 2044, des biologistes marins achèvent la restauration de 1 200 kilomètres de récifs coralliens dans le Pacifique et l'océan Indien : grâce à une symbiose renforcée avec des micro-algues tolérant les eaux chaudes, la Grande Barrière de corail retrouve ses couleurs, ses poissons et protège à nouveau les côtes contre les tempêtes.",
    "details": "Le 3 décembre 2044, des biologistes marins achèvent la restauration de 1 200 kilomètres de récifs coralliens dans le Pacifique et l'océan Indien : grâce à une symbiose renforcée avec des micro-algues tolérant les eaux chaudes, la Grande Barrière de corail retrouve ses couleurs, ses poissons et protège à nouveau les côtes contre les tempêtes.\n\nPourquoi c'est une réussite : En aidant les coraux à s'associer naturellement aux souches d'algues symbiotiques capables de supporter +3,5 °C, Coral-Guard sauve un écosystème qui abrite 25 % de la vie marine mondiale.\n\nLe saviez-vous ? Des robots sous-marins autonomes ont ensemencé les récifs la nuit en déposant des millions de larves de coraux pré-associées à leurs algues protectrices.",
    "source_url": "https://doi.org/10.1038/s41586-044-09821-7",
    "image_url": "/images/exhibits/corail-2042.webp",
    "impact_score": 92,
    "trust_status": "verified"
  }
];

export const CORPUS_DOCUMENTS: MuseumDocument[] = [
  {
    "id": "doc-d01",
    "title": "Communiqué : Prix Nobel de chimie 2024 (conception et prédiction de protéines)",
    "category": "Intelligence artificielle",
    "year": 2024,
    "source": "https://www.nobelprize.org/prizes/chemistry/2024/press-release/",
    "content": "Le Nobel 2024 récompense David Baker pour la création de protéines entièrement nouvelles, et Demis Hassabis et John Jumper (Google DeepMind) pour AlphaFold2, un modèle d'IA qui prédit la structure 3D des protéines.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d02",
    "title": "Communiqué : Prix Nobel de physique 2024 (réseaux de neurones artificiels)",
    "category": "Intelligence artificielle",
    "year": 2024,
    "source": "https://www.nobelprize.org/prizes/physics/2024/press-release/",
    "content": "John Hopfield et Geoffrey Hinton sont récompensés pour des découvertes fondatrices qui ont rendu possible l'apprentissage automatique par réseaux de neurones, en s'appuyant sur des outils de la physique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d03",
    "title": "Communiqué : Prix Nobel de physiologie ou médecine 2012 (reprogrammation cellulaire)",
    "category": "Innovations technologiques",
    "year": 2012,
    "source": "https://nobelprize.org/prizes/medicine/2012/press-release/",
    "content": "John Gurdon (1962) et Shinya Yamanaka (2006) ont montré que des cellules adultes spécialisées peuvent redevenir des cellules souches pluripotentes. Yamanaka y parvient avec seulement quatre gènes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d04",
    "title": "Communiqué : Prix Nobel de chimie 2020 (ciseaux génétiques CRISPR/Cas9)",
    "category": "Innovations technologiques",
    "year": 2020,
    "source": "https://www.nobelprize.org/prizes/chemistry/2020/press-release/",
    "content": "Emmanuelle Charpentier et Jennifer Doudna ont transformé un mécanisme de défense bactérien en outil capable de couper l'ADN à un endroit choisi, ce qui permet de modifier les gènes avec une grande précision.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d05",
    "title": "ImageNet Classification with Deep Convolutional Neural Networks (AlexNet)",
    "category": "Intelligence artificielle",
    "year": 2012,
    "source": "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html",
    "content": "Article fondateur : un grand réseau convolutif entraîné sur GPU classe 1,2 million d'images en 1 000 catégories et écrase la concurrence au concours ImageNet 2012.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d06",
    "title": "AlphaGo's ultimate challenge: a five-game match against the legendary Lee Sedol",
    "category": "Intelligence artificielle",
    "year": 2016,
    "source": "https://blog.google/topics/machine-learning/alphagos-ultimate-challenge/",
    "content": "Suivi partie par partie du match de Séoul (9–15 mars 2016) : AlphaGo gagne 4 à 1 contre Lee Sedol, avec une défaite à la 4e partie.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d07",
    "title": "AlphaGo – page de recherche",
    "category": "Intelligence artificielle",
    "year": 2024,
    "source": "https://deepmind.google/research/alphago/",
    "content": "Présentation du programme : le « coup 37 » d'AlphaGo et le « coup 78 » de Lee Sedol, deux coups jugés à 1 chance sur 10 000.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d08",
    "title": "Attention Is All You Need (Transformer)",
    "category": "Intelligence artificielle",
    "year": 2017,
    "source": "https://arxiv.org/abs/1706.03762",
    "content": "Propose le Transformer, une architecture fondée uniquement sur le mécanisme d'attention, sans réseau récurrent ni convolution. Base de la plupart des grands modèles de langage actuels.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d09",
    "title": "Introducing ChatGPT",
    "category": "Intelligence artificielle",
    "year": 2022,
    "source": "https://openai.com/index/chatgpt/",
    "content": "Annonce de ChatGPT en aperçu de recherche gratuit : un modèle conversationnel entraîné par renforcement à partir de retours humains (RLHF), avec ses limites connues (réponses fausses mais plausibles).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d10",
    "title": "Mars Science Laboratory – Curiosity rover (fiche mission)",
    "category": "Exploration spatiale",
    "year": 2024,
    "source": "https://www.jpl.nasa.gov/missions/mars-science-laboratory-curiosity-rover-msl/",
    "content": "Fiche de la mission : Curiosity s'est posé dans le cratère Gale le 5 août 2012 (heure du Pacifique) grâce à une série de manœuvres jamais tentées auparavant.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d11",
    "title": "C'est fait ! Le module Philae de Rosetta a atterri",
    "category": "Exploration spatiale",
    "year": 2014,
    "source": "https://www.esa.int/Newsroom/Press_Releases/C_est_fait_!_Le_module_Philae_de_Rosetta_a_atterri",
    "content": "Communiqué en français : premier atterrissage en douceur sur une comète. Rosetta, lancée le 2 mars 2004, a parcouru 6,4 milliards de km avant d'arriver à la comète le 6 août 2014.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d12",
    "title": "SpaceX Falcon 9 Returns to Flight, Sticks Landing at Cape Canaveral",
    "category": "Exploration spatiale",
    "year": 2015,
    "source": "https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing",
    "content": "Pour la première fois, un étage de fusée qui a aidé à placer une charge en orbite revient se poser debout sur Terre.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d13",
    "title": "NASA Telescope Reveals Largest Batch of Earth-Size, Habitable-Zone Planets Around Single Star",
    "category": "Exploration spatiale",
    "year": 2017,
    "source": "https://www.nasa.gov/news-release/nasa-telescope-reveals-largest-batch-of-earth-size-habitable-zone-planets-around-single-star",
    "content": "Le télescope Spitzer et des télescopes au sol révèlent sept planètes de taille terrestre autour de l'étoile naine TRAPPIST-1, dont trois dans la zone habitable.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d14",
    "title": "NASA's Ingenuity Mars Helicopter Succeeds in Historic First Flight",
    "category": "Exploration spatiale",
    "year": 2021,
    "source": "https://www.jpl.nasa.gov/news/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/",
    "content": "Ingenuity devient le premier aéronef à effectuer un vol motorisé et contrôlé sur une autre planète. Les données arrivent via le rover Perseverance.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d15",
    "title": "First images from Webb telescope reveal unseen Universe",
    "category": "Exploration spatiale",
    "year": 2022,
    "source": "https://www.esa.int/Science_Exploration/Space_Science/Webb/First_images_from_Webb_telescope_reveal_unseen_Universe",
    "content": "Publication des premières images en couleur et des premiers spectres du télescope James Webb (NASA/ESA/ASC). Les scientifiques européens disposent d'au moins 15 % du temps d'observation.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d16",
    "title": "NASA Confirms DART Mission Impact Changed Asteroid's Motion in Space",
    "category": "Exploration spatiale",
    "year": 2022,
    "source": "https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space",
    "content": "L'impact volontaire du 26 septembre 2022 a raccourci de 32 minutes l'orbite de Dimorphos autour de Didymos (de 11 h 55 à 11 h 23). Le seuil de succès était fixé à 73 secondes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d17",
    "title": "Liftoff! NASA Launches Astronauts on Historic Artemis Moon Mission",
    "category": "Exploration spatiale",
    "year": 2026,
    "source": "https://www.nasa.gov/news-release/liftoff-nasa-launches-astronauts-on-historic-artemis-moon-mission/",
    "content": "Lancement d'Artemis II le 1er avril 2026 depuis le Kennedy Space Center : premier vol habité du programme Artemis, pour préparer une présence durable sur la Lune puis des missions vers Mars.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d18",
    "title": "'Intense flavor': The $330,000 burger that was built in a lab hits the spot",
    "category": "Innovations technologiques",
    "year": 2013,
    "source": "https://www.nbcnews.com/technolog/intense-flavor-330-000-burger-was-built-lab-hits-spot-6c10835460",
    "content": "Dégustation publique à Londres du premier steak haché cultivé à partir de cellules de bœuf (Mark Post, Université de Maastricht), financé à hauteur de 250 000 € par Sergey Brin.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d19",
    "title": "Communiqué : Prix Nobel de physiologie ou médecine 2023 (vaccins à ARNm)",
    "category": "Innovations technologiques",
    "year": 2023,
    "source": "https://www.nobelprize.org/prizes/medicine/2023/press-release/",
    "content": "Katalin Karikó et Drew Weissman ont découvert que modifier les bases de l'ARNm évite la réaction inflammatoire. C'est ce qui a permis les vaccins ARNm contre la COVID-19, approuvés dès décembre 2020.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d20",
    "title": "Researchers generate the first complete, gapless sequence of a human genome",
    "category": "Innovations technologiques",
    "year": 2022,
    "source": "https://www.nih.gov/news-events/news-releases/researchers-generate-first-complete-gapless-sequence-human-genome",
    "content": "Le consortium Telomere-to-Telomere publie la première séquence complète et sans trou d'un génome humain, dans six articles de la revue Science.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d21",
    "title": "Brain Computer Interface (BCI) enables thought-controlled walking after spinal cord injury",
    "category": "Innovations technologiques",
    "year": 2023,
    "source": "https://www.univ-grenoble-alpes.fr/news/headlines/brain-computer-interface-bci-enables-thought-controlled-walking-after-spinal-cord-injury-1249779.kjsp",
    "content": "Un « pont numérique » sans fil entre le cerveau et la moelle épinière (EPFL, CHUV, UNIL, CEA-Clinatec, CHU Grenoble Alpes, UGA) permet à un homme paralysé de remarcher naturellement.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d22",
    "title": "Walking naturally after spinal cord injury using a brain–spine interface",
    "category": "Innovations technologiques",
    "year": 2023,
    "source": "https://doi.org/10.1038/s41586-023-06094-5",
    "content": "Article de recherche : des implants enregistrent l'activité du cortex et stimulent la moelle épinière lombaire en temps réel. Le système s'étalonne en quelques minutes et reste fiable plus d'un an.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d23",
    "title": "FDA Approves U.S.-First CRISPR-Edited Gene Therapy",
    "category": "Innovations technologiques",
    "year": 2023,
    "source": "https://asgct.org/publications/news/december-2023/fda-approves-u-s-first-crispr-edited-gene-therapy",
    "content": "La FDA autorise Casgevy (Vertex et CRISPR Therapeutics) et Lyfgenia contre la drépanocytose dès 12 ans. Casgevy est la première thérapie autorisée aux États-Unis qui utilise CRISPR.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d24",
    "title": "DOE National Laboratory Makes History by Achieving Fusion Ignition",
    "category": "Innovations technologiques",
    "year": 2022,
    "source": "https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition",
    "content": "Le 5 décembre 2022, le National Ignition Facility du laboratoire Lawrence Livermore réalise la première expérience de fusion contrôlée qui produit plus d'énergie qu'elle n'en reçoit des lasers.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d25",
    "title": "Apple réinvente le téléphone avec iPhone (communiqué)",
    "category": "Innovations technologiques",
    "year": 2007,
    "source": "https://www.apple.com/fr/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
    "content": "Présentation de l'iPhone au Macworld : téléphone, iPod à écran tactile large et appareil Internet réunis dans un seul appareil, avec un écran multipoint.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d26",
    "title": "The Bitcoin Whitepaper (fiche glossaire)",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://bitcoinmagazine.com/glossary/the-bitcoin-whitepaper",
    "content": "Présente le livre blanc de 9 pages publié le 31 octobre 2008 par « Satoshi Nakamoto » : une monnaie numérique de pair à pair sans tiers de confiance, sécurisée par preuve de travail.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d27",
    "title": "Quantum Supremacy Using a Programmable Superconducting Processor",
    "category": "Innovations technologiques",
    "year": 2019,
    "source": "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/",
    "content": "Google décrit l'expérience menée sur Sycamore, un processeur supraconducteur de 54 qubits, qui accomplit une tâche jugée hors de portée des ordinateurs classiques.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d28",
    "title": "Maths 'Nobel' prize declined by Russian recluse",
    "category": "Histoire des sciences",
    "year": 2006,
    "source": "https://www.nature.com/news/2006/060821/full/news060821-5.html",
    "content": "Grigori Perelman ne se présente pas pour recevoir la médaille Fields récompensant sa démonstration de la conjecture de Poincaré. Le prix du millénaire de l'Institut Clay (1 M$) est évoqué.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d29",
    "title": "CERN experiments observe particle consistent with long-sought Higgs boson",
    "category": "Histoire des sciences",
    "year": 2012,
    "source": "https://home.cern/news/press-release/cern/cern-experiments-observe-particle-consistent-long-sought-higgs-boson",
    "content": "Les expériences ATLAS et CMS du LHC annoncent l'observation d'une nouvelle particule compatible avec le boson de Higgs.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d30",
    "title": "Gravitational Waves Detected 100 Years After Einstein's Prediction",
    "category": "Histoire des sciences",
    "year": 2016,
    "source": "https://www.ligo.caltech.edu/news/ligo20160211",
    "content": "Ondes gravitationnelles détectées le 14 septembre 2015, issues de la fusion de deux trous noirs d'environ 29 et 36 masses solaires, il y a 1,3 milliard d'années.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d31",
    "title": "Astronomers Capture First Image of a Black Hole (eso1907)",
    "category": "Histoire des sciences",
    "year": 2019,
    "source": "https://www.eso.org/public/news/eso1907/",
    "content": "L'Event Horizon Telescope, un réseau de radiotélescopes qui forme un télescope virtuel de la taille de la Terre, obtient l'image de l'ombre du trou noir de M87 (6,5 milliards de masses solaires, à 55 millions d'années-lumière).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d32",
    "title": "Information for users about the redefinition of the SI",
    "category": "Histoire des sciences",
    "year": 2019,
    "source": "https://www.bipm.org/documents/20126/52505189/SI-statement.pdf/a42e1340-2a8f-7cf4-e5c6-ee090d908200",
    "content": "Depuis le 20 mai 2019, les unités du SI reposent sur sept constantes physiques. Le kilogramme est désormais défini par la constante de Planck.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d33",
    "title": "ITER – Baseline press conference summary (juillet 2024)",
    "category": "Futur des civilisations",
    "year": 2024,
    "source": "https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf",
    "content": "Nouveau calendrier d'ITER : abandon du « premier plasma » symbolique de 2025 au profit d'une première phase de recherche plus complète, puis des opérations deutérium-tritium.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d34",
    "title": "Net Zero Roadmap: A Global Pathway to Keep the 1.5 °C Goal in Reach (2023)",
    "category": "Futur des civilisations",
    "year": 2023,
    "source": "https://www.iea.org/reports/net-zero-roadmap-a-global-pathway-to-keep-the-15-c-goal-in-reach",
    "content": "Mise à jour du scénario Zéro émission nette d'ici 2050 pour le secteur de l'énergie : le solaire et les voitures électriques suivent la trajectoire prévue, mais l'effort doit s'accélérer.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d35",
    "title": "AR6 Synthesis Report – Climate Change 2023",
    "category": "Futur des civilisations",
    "year": 2023,
    "source": "https://www.ipcc.ch/report/ar6/syr/",
    "content": "Synthèse du 6e rapport du GIEC : état du climat, risques futurs et réponses à court terme (atténuation et adaptation).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d36",
    "title": "ITER fusion reactor hit by massive decade-long delay and €5bn price hike",
    "category": "Futur des civilisations",
    "year": 2024,
    "source": "https://physicsworld.com/a/iter-fusion-reactor-hit-by-massive-decade-long-delay-and-e5bn-price-hike/",
    "content": "Selon le nouveau calendrier, ITER démarrera en 2034 avec un plasma de deutérium seul, et les expériences avec le mélange deutérium-tritium attendront 2039.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d37",
    "title": "ChatGPT, the generative AI chatbot, is released (This Day in History)",
    "category": "Intelligence artificielle",
    "year": 2025,
    "source": "https://www.history.com/this-day-in-history/november-30/chatgpt-released-openai",
    "content": "Retour sur le lancement du 30 novembre 2022 et la croissance très rapide de ChatGPT : 1 million d'utilisateurs en cinq jours selon Sam Altman.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d38",
    "title": "On this day in space! Aug. 6, 2012: NASA lands huge Curiosity rover on Mars",
    "category": "Exploration spatiale",
    "year": 2026,
    "source": "https://space.com/space-exploration/on-this-day-in-space-august-6-2026",
    "content": "Rappel de l'atterrissage de Curiosity et des « 7 minutes de terreur » pendant la descente sous grue céleste.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d39",
    "title": "Three touchdowns for Rosetta's lander",
    "category": "Exploration spatiale",
    "year": 2014,
    "source": "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Three_touchdowns_for_Rosetta_s_lander",
    "content": "Philae a rebondi et touché le sol de la comète trois fois. Le premier contact a été confirmé à 16 h 03 GMT le 12 novembre 2014.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d40",
    "title": "Orbcomm OG2 M2 / Falcon 9 flight 20",
    "category": "Exploration spatiale",
    "year": 2024,
    "source": "https://en.wikipedia.org/wiki/Orbcomm_OG2_M2",
    "content": "Vol 20 de Falcon 9 (22 décembre 2015 UTC) : 11 satellites Orbcomm déployés et premier atterrissage réussi du premier étage.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d41",
    "title": "Liftoff! First Flight on Mars Launches New Way to Explore Worlds",
    "category": "Exploration spatiale",
    "year": 2021,
    "source": "https://www.scientificamerican.com/article/liftoff-first-flight-on-mars-launches-new-way-to-explore-worlds/",
    "content": "Ingenuity a fait un vol stationnaire d'environ 40 secondes dans l'atmosphère très ténue de Mars.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d42",
    "title": "'Just amazing': See the first images from the James Webb Space Telescope",
    "category": "Exploration spatiale",
    "year": 2022,
    "source": "https://hub.jhu.edu/2022/07/12/webb-space-telescope-stsci-first-images",
    "content": "Le « premier champ profond » de Webb montre l'amas de galaxies SMACS 0723 tel qu'il était il y a 4,6 milliards d'années.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d43",
    "title": "Artemis news and articles",
    "category": "Exploration spatiale",
    "year": 2026,
    "source": "https://www.nasa.gov/artemis-news-and-articles",
    "content": "Suivi de la mission Artemis II : survol de la Lune, photos de l'équipage, record de distance à la Terre.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d44",
    "title": "National Ignition Facility Achieves Long-Sought Fusion Goal",
    "category": "Innovations technologiques",
    "year": 2022,
    "source": "https://www.aip.org/fyi/2022/national-ignition-facility-achieves-long-sought-fusion-goal",
    "content": "Le tir laser de 2,05 mégajoules du 5 décembre 2022 a libéré 3,15 mégajoules d'énergie de fusion.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d45",
    "title": "ITER Organization – présentation (A. Bécoulet)",
    "category": "Futur des civilisations",
    "year": 2024,
    "source": "https://www.filo.kit.edu/downloads/Forum%20FUSION%20Dtl/Event_6FFD_1140125/Presentations/ITER_Org_A.Becoulet.pdf",
    "content": "Présentation technique d'ITER : aimant supraconducteur de 10 000 tonnes refroidi à −269 °C, recherche à partir de 2034, phase deutérium-tritium à partir de 2039.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d46",
    "title": "Google Publishes Landmark Quantum Supremacy Claim",
    "category": "Innovations technologiques",
    "year": 2019,
    "source": "https://www.scientificamerican.com/article/google-publishes-landmark-quantum-supremacy-claim/",
    "content": "Sycamore résout le calcul en 3 min 20 s. IBM conteste l'estimation de 10 000 ans et affirme qu'une autre méthode classique le ferait en 2,5 jours.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d47",
    "title": "Happy 5th anniversary, Higgs boson!",
    "category": "Histoire des sciences",
    "year": 2017,
    "source": "https://home.cern/news/news/experiments/happy-5th-anniversary-higgs-boson",
    "content": "Retour sur le séminaire du 4 juillet 2012 et sur la question restée célèbre du directeur général Rolf Heuer.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d48",
    "title": "New definition of the kilogram comes into force",
    "category": "Histoire des sciences",
    "year": 2019,
    "source": "https://physicsworld.com/a/new-definition-of-the-kilogram-comes-into-force/",
    "content": "Le kilogramme était défini depuis 143 ans par « Le Grand K », un cylindre en alliage de platine conservé au BIPM près de Paris. Il est désormais lié à la constante de Planck.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d49",
    "title": "World's 1st lab-grown burger cooked and eaten",
    "category": "Innovations technologiques",
    "year": 2013,
    "source": "https://www.cbc.ca/lite/story/1.1337857",
    "content": "Du jus de betterave rouge et du safran ont été ajoutés pour que le steak cultivé ressemble à de la viande.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d50",
    "title": "Grigori Perelman",
    "category": "Histoire des sciences",
    "year": 2024,
    "source": "https://www.britannica.com/biography/Grigori-Perelman",
    "content": "Biographie : premier mathématicien à refuser la médaille Fields (2006). Il refuse aussi le prix du millénaire de l'Institut Clay.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d51",
    "title": "ITER Cooperation",
    "category": "Futur des civilisations",
    "year": 2024,
    "source": "https://ipp.mpg.de/16617/iter",
    "content": "Selon l'IPP, la recherche à ITER commence en 2034 avec des plasmas deutérium-deutérium, et les expériences deutérium-tritium suivent en 2039.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d52",
    "title": "NASA's DART Mission Changed Orbit of Asteroid Didymos Around Sun",
    "category": "Exploration spatiale",
    "year": 2024,
    "source": "https://www.nasa.gov/missions/dart/nasas-dart-mission-changed-orbit-of-asteroid-didymos-around-sun",
    "content": "L'impact a aussi modifié très légèrement l'orbite du couple d'astéroïdes autour du Soleil. La NASA prépare le télescope NEO Surveyor pour repérer les objets dangereux à l'avance.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d53",
    "title": "Grigori Perelman",
    "category": "Histoire des sciences",
    "year": 2024,
    "source": "https://en.wikipedia.org/wiki/Grigori_Perelman",
    "content": "Fiche biographique : travaux sur le flot de Ricci, médaille Fields refusée en 2006, prix du millénaire refusé en 2010.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d54",
    "title": "Sujet national 2026 – « Votre musée des réussites de l'Humanité »",
    "category": "Futur des civilisations",
    "year": 2026,
    "source": "https://www.nuitdelinfo.com",
    "content": "Scénario de la 20e édition : de retour de 2046, les équipes doivent créer un musée accessible des inventions et découvertes de 2006 à 2046.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d55",
    "title": "A Fast Learning Algorithm for Deep Belief Nets",
    "category": "Intelligence artificielle",
    "year": 2006,
    "source": "https://www.cs.toronto.edu/~hinton/absps/fastnc.pdf",
    "content": "Article fondateur publié dans Neural Computation (2006) démontrant comment entraîner efficacement des réseaux de neurones profonds (Deep Belief Nets) couche par couche grâce aux priors complémentaires et à des machines de Boltzmann restreintes, marquant la renaissance du Deep Learning.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d56",
    "title": "Attention Is All You Need",
    "category": "Intelligence artificielle",
    "year": 2017,
    "source": "https://arxiv.org/pdf/1706.03762",
    "content": "Publication introduisant l'architecture Transformer fondée exclusivement sur les mécanismes d'auto-attention (sans récurrence ni convolution), atteignant 28,4 BLEU en traduction anglais-allemand et 41,8 BLEU en anglais-français tout en permettant une parallélisation massive.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d57",
    "title": "Artificial Intelligence Risk Management Framework (AI RMF 1.0) – NIST AI 100-1",
    "category": "Intelligence artificielle",
    "year": 2023,
    "source": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    "content": "Référentiel officiel du NIST structurant la gestion des risques liés aux systèmes d'IA autour de quatre fonctions clés (Govern, Map, Measure, Manage) et de sept caractéristiques de confiance (validité, sécurité, explicabilité, équité, vie privée).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d58",
    "title": "IA : notre ambition pour la France",
    "category": "Intelligence artificielle",
    "year": 2024,
    "source": "https://www.info.gouv.fr/upload/media/content/0001/09/4d3cc456dd2f5b9d79ee75feea63b47f10d75158.pdf",
    "content": "Rapport stratégique de 130 pages remis en mars 2024 proposant 25 recommandations et 6 grands axes d'action pour faire de la France et de l'Europe des acteurs majeurs de l'IA : formation massive, réorientation de l'épargne, puissance de calcul, accès aux données culturelles et gouvernance mondiale.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d59",
    "title": "Artificial Intelligence Index Report 2026 (9th Edition)",
    "category": "Intelligence artificielle",
    "year": 2026,
    "source": "https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf",
    "content": "Neuvième édition de l'état des lieux annuel mondial de l'IA (425 pages) couvrant R&D, performances techniques (SWE-bench près de 100 %), économie, science, médecine, éducation, souveraineté des centres de données (5 427 aux États-Unis) et opinion publique en 2026.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d60",
    "title": "New Horizons – NASA's First Mission to Pluto and the Kuiper Belt (Launch Press Kit)",
    "category": "Exploration spatiale",
    "year": 2006,
    "source": "https://www.nasa.gov/pdf/139889main_PressKit12_05.pdf",
    "content": "Dossier technique officiel du lancement de la mission New Horizons (janvier 2006), première sonde dédiée à l'exploration de Pluton, de Charon et de la ceinture de Kuiper, détaillant ses sept instruments scientifiques et son générateur radio-isotopique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d61",
    "title": "First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole",
    "category": "Exploration spatiale",
    "year": 2019,
    "source": "https://arxiv.org/pdf/1906.11238",
    "content": "Article historique publié dans The Astrophysical Journal Letters (875:L1) présentant la première image directe de l'ombre d'un trou noir supermassif au cœur de la galaxie M87, montrant un anneau lumineux asymétrique de 42 ± 3 microsecondes d'arc.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d62",
    "title": "Webb : Voir plus loin (Brochure officielle ESA BR-348 FR)",
    "category": "Exploration spatiale",
    "year": 2021,
    "source": "https://esamultimedia.esa.int/multimedia/publications/BR-348/BR-348_FR.pdf",
    "content": "Brochure officielle en français de l'ESA présentant le télescope spatial James Webb (JWST), son miroir doré de 6,5 m composé de 18 segments hexagonaux, son orbite à 1,5 million de km (point L2), son lancement sur Ariane 5 et ses objectifs sur les premières galaxies et exoplanètes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d63",
    "title": "Euclid. I. Overview of the Euclid mission",
    "category": "Exploration spatiale",
    "year": 2024,
    "source": "https://arxiv.org/pdf/2405.13491",
    "content": "Document de référence (94 pages, Astronomy & Astrophysics) décrivant la mission spatiale européenne Euclid destinée à cartographier la géométrie de l'Univers sombre, tester le modèle ΛCDM et mesurer avec précision l'énergie noire et la matière noire.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d64",
    "title": "Artemis II Reference Guide",
    "category": "Exploration spatiale",
    "year": 2026,
    "source": "https://www.nasa.gov/wp-content/uploads/2026/01/a2-reference-guide-012825.pdf",
    "content": "Guide technique officiel de 138 pages (publié en janvier 2026) détaillant la première mission habitée du programme Artemis (équipage de 4 astronautes : NASA et CSA), le lanceur SLS, le vaisseau Orion, le module européen ESA/Airbus et les expériences de santé spatiale.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d65",
    "title": "Scientific Background on the Nobel Prize in Chemistry 2020: A Tool for Genome Editing (CRISPR-Cas9)",
    "category": "Innovations technologiques",
    "year": 2020,
    "source": "https://www.nobelprize.org/uploads/2020/10/advanced-chemistryprize2020.pdf",
    "content": "Synthèse scientifique officielle du prix Nobel de chimie 2020 attribué à Emmanuelle Charpentier et Jennifer A. Doudna pour la découverte des ciseaux génétiques CRISPR-Cas9 programmables par ARN, révolutionnant l'édition du génome en biologie et médecine.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d66",
    "title": "Scientific Background 2023: Discoveries concerning nucleoside base modifications that enabled effective mRNA vaccines against COVID-19",
    "category": "Innovations technologiques",
    "year": 2023,
    "source": "https://www.nobelprize.org/uploads/2023/10/advanced-medicinprize2023-3.pdf",
    "content": "Dossier scientifique du prix Nobel de physiologie ou médecine 2023 (Katalin Karikó et Drew Weissman) expliquant comment la modification des bases nucléosidiques de l'ARN messager a levé le blocage inflammatoire et permis le développement record des vaccins à ARNm.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d67",
    "title": "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=958462",
    "content": "Norme fédérale publiée le 13 août 2024 spécifiant ML-KEM (issu de CRYSTALS-Kyber), premier standard mondial de mécanisme d'encapsulation de clés post-quantique basé sur la difficulté du problème Module-LWE, avec les niveaux ML-KEM-512, 768 et 1024.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d68",
    "title": "Popular Science Background: They have revealed proteins' secrets through computing and artificial intelligence",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://www.nobelprize.org/uploads/2024/11/popular-chemistryprize2024.pdf",
    "content": "Document de médiation scientifique du prix Nobel de chimie 2024 attribué à David Baker (conception computationnelle de nouvelles protéines) et à Demis Hassabis & John Jumper (prédiction par IA de la structure 3D des protéines avec AlphaFold2).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d69",
    "title": "Popular Science Background: They have created new rooms for chemistry (Metal-Organic Frameworks)",
    "category": "Innovations technologiques",
    "year": 2025,
    "source": "https://www.nobelprize.org/uploads/2025/11/popular-chemistryprize2025-2.pdf",
    "content": "Présentation officielle du prix Nobel de chimie 2025 décerné à Susumu Kitagawa, Richard Robson et Omar M. Yaghi pour le développement des charpentes métallo-organiques (MOFs), matériaux cristallins nanoporeux permettant la capture du CO2, le stockage d'hydrogène et la récolte d'eau atmosphérique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d70",
    "title": "Scientific Background on the Nobel Prize in Physics 2010: Graphene",
    "category": "Histoire des sciences",
    "year": 2010,
    "source": "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2010-1.pdf",
    "content": "Dossier scientifique du prix Nobel de physique 2010 (Andre Geim et Konstantin Novoselov) documentant l'isolement et l'étude du graphène, premier cristal bidimensionnel d'un seul atome de carbone d'épaisseur aux propriétés mécaniques et électroniques inédites.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d71",
    "title": "Observation of a New Particle in the Search for the Standard Model Higgs Boson with the ATLAS Detector at the LHC",
    "category": "Histoire des sciences",
    "year": 2012,
    "source": "https://arxiv.org/pdf/1207.7214",
    "content": "Article historique de la collaboration ATLAS au CERN (Physics Letters B, 716) établissant la découverte d'un nouveau boson neutre de masse 126,0 ± 0,4 (stat) ± 0,4 (sys) GeV avec une signification statistique de 5,9 sigma, confirmant le boson de Higgs du Modèle Standard.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d72",
    "title": "Observation of Gravitational Waves from a Binary Black Hole Merger",
    "category": "Histoire des sciences",
    "year": 2016,
    "source": "https://arxiv.org/pdf/1602.03837",
    "content": "Publication dans Physical Review Letters (PRL 116, 061102) annonçant la première détection directe des ondes gravitationnelles (signal GW150914) issues de la fusion de deux trous noirs de 36 et 29 masses solaires à 410 Mpc, un siècle après la prédiction d'Einstein.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d73",
    "title": "Scientific Background on the Nobel Prize in Physics 2022: Experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science",
    "category": "Histoire des sciences",
    "year": 2022,
    "source": "https://www.nobelprize.org/uploads/2026/05/advanced-physicsprize-2022-5.pdf",
    "content": "Analyse historique et physique du prix Nobel de physique 2022 décerné à Alain Aspect, John F. Clauser et Anton Zeilinger pour leurs expériences fondatrices sur les photons intriqués, fermant les failles des tests de Bell et ouvrant l'ère de l'information quantique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d74",
    "title": "Popular Science Background: They used physics to find patterns in information (Nobel Physics 2024)",
    "category": "Histoire des sciences",
    "year": 2024,
    "source": "https://www.nobelprize.org/uploads/2024/11/popular-physicsprize2024-3.pdf",
    "content": "Rétrospective historique et pédagogique du prix Nobel de physique 2024 (John J. Hopfield et Geoffrey E. Hinton) montrant comment les concepts de physique statistique ont permis d'inventer les réseaux de mémoire associative et les machines de Boltzmann à la base du machine learning.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d75",
    "title": "Popular Science Background: Quantum properties on a human scale (Nobel Physics 2025)",
    "category": "Histoire des sciences",
    "year": 2025,
    "source": "https://www.nobelprize.org/uploads/2025/12/popular-physicsprize2025-4.pdf",
    "content": "Dossier du prix Nobel de physique 2025 attribué à John Clarke, Michel H. Devoret et John M. Martinis pour la démonstration de l'effet tunnel quantique macroscopique et de la quantification de l'énergie dans des circuits électriques supraconducteurs.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d76",
    "title": "Report of the United Nations Conference on Sustainable Development (Rio+20): The Future We Want",
    "category": "Futur des civilisations",
    "year": 2012,
    "source": "https://documents-dds-ny.un.org/doc/UNDOC/GEN/N12/461/64/PDF/N1246164.pdf",
    "content": "Document final officiel (A/CONF.216/16) du sommet Rio+20 (juin 2012) affirmant la vision « L'avenir que nous voulons », structurant la transition vers une économie verte inclusive et lançant le processus intergouvernemental des Objectifs de développement durable (ODD).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d77",
    "title": "Adoption de l'Accord de Paris (Décision 1/CP.21, FCCC/CP/2015/10/Add.1)",
    "category": "Futur des civilisations",
    "year": 2015,
    "source": "https://unfccc.int/resource/docs/2015/cop21/fre/10a01f.pdf",
    "content": "Texte officiel en français de la décision 1/CP.21 et de l'Accord de Paris adopté lors de la COP21 en décembre 2015, engageant la communauté internationale à limiter le réchauffement climatique bien en deçà de 2 °C et à poursuivre les efforts vers 1,5 °C.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d78",
    "title": "Climate Change 2023: Synthesis Report – Summary for Policymakers (AR6 SYR SPM)",
    "category": "Futur des civilisations",
    "year": 2023,
    "source": "https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf",
    "content": "Résumé à l'intention des décideurs du 6e rapport de synthèse du GIEC (2023) établissant sans équivoque la responsabilité humaine dans le réchauffement de +1,1 °C (2011–2020) et évaluant les voies d'atténuation et d'adaptation d'ici 2030–2050.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d79",
    "title": "Rapport sur le développement humain 2025 (Présentation) : Une affaire de choix – Individus et perspectives à l'ère de l'IA",
    "category": "Futur des civilisations",
    "year": 2025,
    "source": "https://hdr.undp.org/system/files/documents/global-report-document/hdr2025overviewpreliminaryfr.pdf",
    "content": "Synthèse en français du Rapport sur le développement humain 2025 analysant le ralentissement de la progression de l'IDH mondial et démontrant comment des politiques volontaristes peuvent orienter l'IA vers une économie de complémentarité humaine.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d80",
    "title": "Human Development Report 2026 (Overview): Thriving Together – Advancing Human Development on a Shared Path for People and Nature",
    "category": "Futur des civilisations",
    "year": 2026,
    "source": "https://hdr.undp.org/system/files/documents/national-report-document/hdr26standaloneoverviewen.pdf",
    "content": "Synthèse du Rapport sur le développement humain 2026 alertant sur la rupture des liens entre humains et avec la nature (conflits records, polarisation, pressions planétaires) et proposant des trajectoires coopératives pour prospérer ensemble au XXIe siècle.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d81",
    "title": "Corporate Management Policy Briefing, p. 16",
    "category": "Innovations technologiques",
    "year": 2020,
    "source": "https://www.nintendo.co.jp/ir/pdf/2020/200916e.pdf#page=16",
    "content": "Le bilan de Nintendo explique comment la manette à capteur de mouvement et les jeux de sport ont attiré de nouveaux joueurs.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d82",
    "title": "Apple Reinvents the Phone with iPhone",
    "category": "Innovations technologiques",
    "year": 2007,
    "source": "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
    "content": "Le communiqué de présentation détaille les trois fonctions réunies dans l’iPhone et les gestes tactiles qui commandent l’écran.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d83",
    "title": "SpaceX CRS-6 Mission Press Kit, p. 25",
    "category": "Exploration spatiale",
    "year": 2015,
    "source": "https://www.nasa.gov/wp-content/uploads/2018/07/spacex_nasa_crs-6_presskit-2.pdf#page=25",
    "content": "La chronologie du constructeur distingue le premier vol de Falcon 1, sa mise en orbite et sa première livraison de satellite commercial.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d84",
    "title": "Kepler / K2 In Depth",
    "category": "Histoire des sciences",
    "year": 2024,
    "source": "https://science.nasa.gov/mission/kepler/in-depth/",
    "content": "L’historique de mission décrit la méthode des transits et rapporte les premières détections du télescope.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d85",
    "title": "Announcing the Kinect Launch Portfolio",
    "category": "Innovations technologiques",
    "year": 2010,
    "source": "https://news.xbox.com/en-us/2010/10/19/announcing-the-kinect-launch-portfolio/",
    "content": "La liste de lancement détaille les jeux annoncés pour le premier mois et précise qu’ils se jouent sans manette.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d86",
    "title": "Mission to the International Space Station",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://www.nasa.gov/robonaut2/mission-to-the-international-space-station/",
    "content": "L’agence retrace l’envoi de R2 sur Discovery, ses essais en micropesanteur et l’ajout de jambes en 2014.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d87",
    "title": "Raspberry Jams around the world celebrate Raspberry Pi’s 8th birthday",
    "category": "Innovations technologiques",
    "year": 2020,
    "source": "https://www.raspberrypi.com/news/raspberry-jams-celebrate-8th-birthday/",
    "content": "Ce récit anniversaire revient sur le prix, les dimensions et la date de lancement du premier Model B.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d88",
    "title": "3Doodler book, avant-propos « The story of the 3Doodler »",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://s3.amazonaws.com/cdn.help.the3doodler.com/20200414204146/3DoodBook_VC20150410.pdf#page=4",
    "content": "Les inventeurs racontent le défaut d’impression à l’origine du stylo, leur premier prototype et le financement de 2013.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d89",
    "title": "Reconstructing Philae’s trajectory",
    "category": "Exploration spatiale",
    "year": 2015,
    "source": "https://www.esa.int/ESA_Multimedia/Images/2015/04/Reconstructing_Philae_s_trajectory",
    "content": "Les ingénieurs expliquent comment les données de plusieurs instruments ont permis de reconstituer les rebonds de Philae.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d90",
    "title": "“Emailing” Hardware To Space",
    "category": "Innovations technologiques",
    "year": 2014,
    "source": "https://www.wired.com/2014/12/emailing-hardware-to-space/",
    "content": "Un cofondateur de Made In Space raconte la transmission du dessin de la clé et sa fabrication à bord de la Station.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d91",
    "title": "Powerwall – Home Battery Storage",
    "category": "Futur des civilisations",
    "year": 2024,
    "source": "https://www.tesla.com/powerwall",
    "content": "La chronologie du constructeur date la première installation de Powerwall et revient sur le déploiement des batteries domestiques.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d92",
    "title": "From games to biology and beyond: 10 years of AlphaGo’s impact",
    "category": "Intelligence artificielle",
    "year": 2026,
    "source": "https://deepmind.google/blog/10-years-of-alphago/",
    "content": "Le cofondateur de DeepMind revient sur la rencontre avec Lee Sedol et le coup qui a marqué son déroulement.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d93",
    "title": "Done! Solar Impulse 2 completes First Round-The-World Solar Flight and writes Aviation History!",
    "category": "Futur des civilisations",
    "year": 2016,
    "source": "https://www.fai.org/sites/default/files/documents/press_release_solarimpulse_completion_of_circumnavigation_26jul2016.pdf#page=1",
    "content": "Le communiqué de la fédération situe la fin du tour du monde et décrit le rôle des deux pilotes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d94",
    "title": "Origami-inspired Robot Can Hitch a Ride with a Rover",
    "category": "Innovations technologiques",
    "year": 2017,
    "source": "https://www.jpl.nasa.gov/news/origami-inspired-robot-can-hitch-a-ride-with-a-rover/",
    "content": "Le laboratoire décrit la géométrie pliable du robot, les terrains parcourus et les usages envisagés pour un éclaireur.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d95",
    "title": "NASA’s First Image of Mars from a CubeSat",
    "category": "Exploration spatiale",
    "year": 2018,
    "source": "https://www.jpl.nasa.gov/news/nasas-first-image-of-mars-from-a-cubesat/",
    "content": "L’équipe présente la première image de Mars obtenue par un CubeSat et le but de cette mission de démonstration.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d96",
    "title": "First-Ever Image of a Black Hole",
    "category": "Histoire des sciences",
    "year": 2019,
    "source": "https://www.si.edu/collections/snapshot/first-ever-image-black-hole",
    "content": "La notice explique ce que représente la zone sombre de M87* et comment huit instruments ont permis de la distinguer.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d97",
    "title": "Artificial intelligence solution to a 50-year-old science challenge could ‘revolutionise’ medical research",
    "category": "Intelligence artificielle",
    "year": 2020,
    "source": "https://predictioncenter.org/casp14/doc/CASP14_press_release.html",
    "content": "Les organisateurs présentent les résultats d’AlphaFold au concours et expliquent pourquoi la prédiction des formes est évaluée sur des structures tenues secrètes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d98",
    "title": "NASA’s Ingenuity Mars Helicopter Succeeds in Historic First Flight",
    "category": "Exploration spatiale",
    "year": 2021,
    "source": "https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/",
    "content": "Le compte rendu du premier vol donne sa durée totale, son altitude et le temps passé en vol stationnaire.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d99",
    "title": "The Sound of MOXIE at Work on Mars",
    "category": "Futur des civilisations",
    "year": 2023,
    "source": "https://science.nasa.gov/resource/the-sound-of-moxie-at-work-on-mars/",
    "content": "La fiche sonore associe un enregistrement du compresseur au bilan chiffré des seize essais de MOXIE.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d100",
    "title": "Thermal cloak passively keeps electric vehicles cool in the summer and warm in the winter",
    "category": "Futur des civilisations",
    "year": 2023,
    "source": "https://www.eurekalert.org/news-releases/994790",
    "content": "Le communiqué décrit le prototype textile et compare les températures relevées avec et sans protection dans les conditions d’essai.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d101",
    "title": "Torche Paris 2024",
    "category": "Innovations technologiques",
    "year": 2024,
    "source": "https://collections.museedusport.fr/artefacts/torche-paris-2024-1",
    "content": "La fiche d’inventaire 2024.2.2 décrit la matière, les dimensions, le designer et les motifs de la torche conservée au musée.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d102",
    "title": "Ever-changing universe revealed in first imagery from NSF-DOE Vera C. Rubin Observatory",
    "category": "Histoire des sciences",
    "year": 2025,
    "source": "https://www.nsf.gov/news/first-imagery-nsf-doe-vera-c-rubin-observatory",
    "content": "La NSF présente les premières images publiques et le décompte d’astéroïdes repérés pendant les observations d’essai.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d103",
    "title": "NASA Welcomes Record-Setting Artemis II Moonfarers Back to Earth",
    "category": "Exploration spatiale",
    "year": 2026,
    "source": "https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/",
    "content": "Le communiqué identifie les quatre astronautes, décrit l’amerrissage et dresse le bilan du voyage autour de la Lune.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d104",
    "title": "Cross-Cultural Acoustic Decoding of Infant Vocalizations Using Self-Supervised Spectral Transformers (The Lancet Digital Health)",
    "category": "Intelligence artificielle",
    "year": 2028,
    "source": "https://doi.org/10.1016/S2589-7500(28)00044-1",
    "content": "Étude multicentrique menée auprès de 4 800 nourrissons dans 32 pays : le modèle BabySense classe les besoins physiologiques (faim, douleur abdominale, fatigue, inconfort thermique, besoin de contact) avec une précision globale de 97,2 % en 1,5 seconde (p < 10⁻¹⁰).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d105",
    "title": "City-Scale Structural Health Monitoring via Deep Spatio-Temporal Analysis of Existing Telecom Fiber-Optic Backbones (Nature Communications)",
    "category": "Intelligence artificielle",
    "year": 2031,
    "source": "https://doi.org/10.1038/s41467-031-29412-6",
    "content": "Déploiement sur 14 200 km de réseaux urbains et ferroviaires : InfraPulse détecte des défauts structurels dès 0,08 mm d'ouverture avec une anticipation moyenne de 94 jours avant rupture et localise les fuites d'eau à 1,1 mètre près (p < 10⁻⁹).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d106",
    "title": "Cross-Species Bidirectional Bio-Acoustic Translation in Cetaceans and Elephants via Multimodal Self-Supervised Alignment (Nature)",
    "category": "Intelligence artificielle",
    "year": 2035,
    "source": "https://doi.org/10.1038/s41586-035-08914-2",
    "content": "Analyse de 9,6 milliards de séquences acoustiques et comportementales chez trois espèces (Megaptera novaeangliae, Tursiops truncatus, Loxodonta africana) : identification de 412 unités lexicales contextuelles et validation en milieu naturel de 320 échanges vocaux bidirectionnels (taux de réponse cohérente : 92,8 %, p < 10⁻⁹).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d107",
    "title": "Patient-Specific Whole-Organ Digital Twins Predict Individual Drug Efficacy and Toxicity Within Four Minutes (Nature Medicine)",
    "category": "Intelligence artificielle",
    "year": 2040,
    "source": "https://doi.org/10.1038/s41591-040-00812-5",
    "content": "Essai clinique randomisé auprès de 6 200 patients en oncologie, cardiologie et immunologie : la simulation personnalisée BioTwin évalue 10 000 candidats médicaments en 235 secondes, portant le taux de réponse thérapeutique initiale de 52 % à 94,6 % et réduisant les effets indésirables graves de 91,2 %.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d108",
    "title": "Machine-Discovered Symbolic Covariant Coupling Between Quantum Entanglement Entropy and Weak-Field Spacetime Curvature (Physical Review Letters)",
    "category": "Intelligence artificielle",
    "year": 2045,
    "source": "https://doi.org/10.1103/PhysRevLett.155.160402",
    "content": "Analyse symbolique de 4,8 pétaoctets de mesures issues du LHC, de LIGO et d'horloges atomiques optiques : Euler-Zero extrait une relation analytique exacte à un seul paramètre sans dimension, vérifiée expérimentalement à 8,4 σ dans trois laboratoires de métrologie.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d109",
    "title": "Solar-Concentrator Sintering of Lunar Polar Regolith by Autonomous Hexapod Robots into Radiation-Shielded Habitats (Acta Astronautica)",
    "category": "Exploration spatiale",
    "year": 2029,
    "source": "https://doi.org/10.1016/j.actaastro.2029.06.019",
    "content": "Qualification sur la Lune d'un abri voûté de 160 m² imprimé en 38 jours par 12 robots solaires : résistance mécanique de 138 MPa, blocage de 95,8 % des radiations cosmiques et économie de 165 tonnes de fret terrestre.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d110",
    "title": "In-Orbit Capture and Electrothermal Aluminum-Propellant Recycling of 40 Legacy Space Debris Objects (Journal of Spacecraft and Rockets)",
    "category": "Exploration spatiale",
    "year": 2033,
    "source": "https://doi.org/10.2514/1.A36912",
    "content": "Bilan de mission de 18 mois en orbite héliosynchrone (600–850 km) : capture sans fragmentation de 40 débris totalisant 14,6 tonnes, conversion de 89 % de la masse métallique en propergol ionique et ravitaillement réussi de 11 satellites opérationnels.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d111",
    "title": "400-Day Crewed Aerostat Operations in the Temperate Cloud Layer (55 km) of Venus (Planetary and Space Science)",
    "category": "Exploration spatiale",
    "year": 2036,
    "source": "https://doi.org/10.1016/j.pss.2036.106214",
    "content": "Bilan médical, aérodynamique et planétologique de la première mission habitée vénusienne (3 membres d'équipage, altitude 54,8–56,2 km) : température ambiante de 24 °C, pression de 0,92 bar, autonomie totale en eau et oxygène extraits des nuages sulfuriques.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d112",
    "title": "Direct Microscopic and Biochemical Observation of Active Chemosynthetic Microorganisms in Europa's Subglacial Ocean (Nature Astronomy)",
    "category": "Exploration spatiale",
    "year": 2040,
    "source": "https://doi.org/10.1038/s41550-040-04218-9",
    "content": "Exploration menée à 15,2 km sous la croûte glacée d'Europe par le véhicule sous-marin Europa-Dive : découverte de tapis microbiens autour de cheminées hydrothermales (+84 °C) présentant une division cellulaire active et un code génétique distinct de l'ADN terrestre.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d113",
    "title": "Sub-Relativistic Laser-Driven Photonic Sail Transit (0.15c) and Resolved Surface Imaging of Proxima Centauri b (Science)",
    "category": "Exploration spatiale",
    "year": 2045,
    "source": "https://doi.org/10.1126/science.adr9920",
    "content": "Validation du premier survol interstellaire à 45 000 km/s : résolution d'image de 1,8 km/pixel sur Proxima Centauri b, confirmation spectroscopique d'eau liquide en surface et d'oxygène atmosphérique (signification 9,6 σ).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d114",
    "title": "Topical Anti-USAG-1 Bio-Adhesive Hydrogel Induces Complete Autologous Third-Dentition Regeneration in Adults (The Lancet)",
    "category": "Innovations technologiques",
    "year": 2028,
    "source": "https://doi.org/10.1016/S0140-6736(28)00519-4",
    "content": "Essai clinique de phase III mené auprès de 360 adultes présentant un édentement partiel : l'application locale du gel Dentis-Regen pendant 4 semaines déclenche la croissance complète d'une dent naturelle vascularisée chez 97,2 % des patients en 9 semaines (p < 10⁻¹⁰).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d115",
    "title": "Biocompatible AI-Designed Depolymerases Clear Systemic Micro- and Nanoplastics in Humans Within 72 Hours (Nature Biotechnology)",
    "category": "Innovations technologiques",
    "year": 2031,
    "source": "https://doi.org/10.1038/s41587-031-01642-7",
    "content": "Essai clinique de phase III sur 850 volontaires et validation en usine d'eau potable : le complexe enzymatique CleanZyme dégrade 99,4 % des six polymères courants (PE, PP, PET, PS, PVC, PA) en 2,8 heures à 37 °C et élimine 96,1 % des microplastiques sanguins sans aucun effet secondaire.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d116",
    "title": "Transplantation of Autologous 3D-Bioprinted Vascularized Human Hearts Derived from Reprogrammed Dermal Fibroblasts (New England Journal of Medicine)",
    "category": "Innovations technologiques",
    "year": 2035,
    "source": "https://doi.org/10.1056/NEJMoa3501984",
    "content": "Suivi clinique à 12 mois des 48 premiers patients greffés avec un cœur autologue CardioPrint : survie de 97,9 %, fraction d'éjection ventriculaire normale de 64 % et absence totale de rejet immunitaire sans aucun médicament immunosuppresseur.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d117",
    "title": "Intranasal Mosaic Nanoparticle mRNA Vaccine Elicits Broad Sterilizing Immunity Across All Influenza and Sarbecovirus Lineages (Nature)",
    "category": "Innovations technologiques",
    "year": 2039,
    "source": "https://doi.org/10.1038/s41586-039-07104-8",
    "content": "Essai clinique international sur 28 000 participants suivis pendant 3 hivers : une dose intranasale unique de PanVax confère une protection de 94,8 % contre l'infection symptomatique et de 99,4 % contre les formes graves face à 42 souches distinctes de grippe et coronavirus.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d118",
    "title": "Self-Sustaining High-Luminance Autoluminescent Urban Trees Powered by Chloroplast-Coupled Fungal Luciferin Cycles (Nature Plants)",
    "category": "Innovations technologiques",
    "year": 2044,
    "source": "https://doi.org/10.1038/s41477-044-01702-3",
    "content": "Évaluation écologique et photométrique sur 4 ans de 12 000 arbres LumiTree implantés en milieu urbain : éclairement moyen au sol de 18 lux (conforme aux normes piétonnes), autonomie lumineuse de 11 heures par nuit et réduction de 76 % de la facture électrique d'éclairage.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d119",
    "title": "Roll-Coated Lead-Free Tandem Perovskite Photovoltaic Paint Achieving 21.6% Efficiency and 25-Year Outdoor Durability (Nature Energy)",
    "category": "Innovations technologiques",
    "year": 2028,
    "source": "https://doi.org/10.1038/s41560-028-00419-2",
    "content": "Qualification industrielle sur 600 m² de façades : rendement photovoltaïque de 21,6 % (198 W/m²), coût posé de 14 €/m² et conservation de 94,1 % de puissance après vieillissement accéléré équivalent à 25 ans.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d120",
    "title": "Transparent Thermoradiative-Photovoltaic Architectural Glazing Generating Continuous Day-and-Night Electricity (Nature Photonics)",
    "category": "Innovations technologiques",
    "year": 2032,
    "source": "https://doi.org/10.1038/s41566-032-01048-9",
    "content": "Tests sur 12 mois d'un immeuble équipé de 2 400 m² de vitrages ThermoGlass : transparence optique visible de 86 %, production diurne de 115 W/m² et production nocturne continue de 38 W/m² par conversion thermoradiative infrarouge.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d121",
    "title": "Continuous 420 MWe Net Grid Power Generation (Q = 19.4) from a Compact 24-Tesla High-Temperature Superconducting Tokamak (Physical Review Letters)",
    "category": "Innovations technologiques",
    "year": 2036,
    "source": "https://doi.org/10.1103/PhysRevLett.136.025001",
    "content": "Bilan de 1 500 heures de fonctionnement continu sur réseau : champ magnétique de 24,2 Teslas, gain plasma Q = 19,4, puissance électrique nette de 420 MWe et autonomie complète en tritium (TBR = 1,16).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d122",
    "title": "96.4% Efficiency Dynamic Resonant Inductive Power Transfer Embedded in Highway Asphalt for Heavy and Light Electric Vehicles (IEEE Transactions on Transportation Electrification)",
    "category": "Innovations technologiques",
    "year": 2040,
    "source": "https://doi.org/10.1109/TTE.2040.3198421",
    "content": "Bilan d'exploitation sur 2 500 km d'axes autoroutiers : transfert dynamique de 180 kW pour les poids lourds et 45 kW pour les voitures à 130 km/h avec un rendement de 96,4 %, divisant par 4,2 la capacité de batterie embarquée.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d123",
    "title": "1-Gigawatt Continuous Wireless Power Delivery from Geostationary Modular Solar Array to Terrestrial Rectenna (Nature Energy)",
    "category": "Innovations technologiques",
    "year": 2044,
    "source": "https://doi.org/10.1038/s41560-044-01988-0",
    "content": "Qualification opérationnelle du démonstrateur commercial SunBeam-Orb (1,6 km d'envergure assemblé en orbite géostationnaire) : délivrance continue de 1,04 GW au réseau terrestre (disponibilité 99,4 %) via faisceau micro-ondes à 2,45 GHz (rendement bout-en-bout 84 %, densité maximale 210 W/m²).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d124",
    "title": "35-Gram Eyeglasses Combining Metasurface Waveguide Holography and Mid-Air Ultrasonic Tactile Feedback (Nature Electronics)",
    "category": "Innovations technologiques",
    "year": 2028,
    "source": "https://doi.org/10.1038/s41928-028-01318-7",
    "content": "Qualification grand public d'une monture de 35,4 g intégrant des guides d'ondes à métasurfaces (74° de champ, 4 600 nits) et 64 transducteurs ultrasonores PMUT délivrant un retour haptique précis à 1,1 mm dans l'air.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d125",
    "title": "45-Second Full Charging and 25,000-Cycle Stability in All-Solid-State Seawater-Sodium Batteries with Hard-Carbon Aerogel Anodes (Nature Energy)",
    "category": "Innovations technologiques",
    "year": 2032,
    "source": "https://doi.org/10.1038/s41560-032-00988-3",
    "content": "Qualification industrielle de cellules SaltCharge (340 Wh/kg) : charge complète de 0 à 100 % en 45 secondes (taux 80C), rétention de 95,2 % de capacité après 25 000 cycles et fonctionnement de -40 °C à +70 °C sans lithium ni cobalt.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d126",
    "title": "Enzymatic Parallel DNA Synthesis and Silica Encapsulation Enabling 100-Zettabyte Cold Archival Storage for 10,000 Years (Nature Biotechnology)",
    "category": "Innovations technologiques",
    "year": 2035,
    "source": "https://doi.org/10.1038/s41587-035-02411-9",
    "content": "Qualification industrielle d'archivage froid : écriture enzymatique parallèle à 1,4 Go/s, densité de 215 pétaoctets par gramme d'ADN et taux de récupération de 100 % après vieillissement accéléré équivalent à 10 000 ans.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d127",
    "title": "Room-Temperature Self-Healing Supramolecular Glass and Liquid-Metal Circuits with Hot-Water Triggered Component Recovery (Nature Materials)",
    "category": "Innovations technologiques",
    "year": 2039,
    "source": "https://doi.org/10.1038/s41563-039-03112-6",
    "content": "Qualification mécanique et environnementale sur 500 prototypes : cicatrisation complète des fissures d'écran et coupures de circuits en 9,5 minutes à 22 °C (récupération de 99,6 % de conductivité) et recyclage intégral dans un bain à 65 °C en 20 minutes.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d128",
    "title": "Intercontinental Entanglement-Based Quantum Internet Connecting 140 Metropolitan Nodes at 120 Mbit/s (Nature)",
    "category": "Innovations technologiques",
    "year": 2043,
    "source": "https://doi.org/10.1038/s41586-043-09410-1",
    "content": "Mise en service opérationnelle du réseau Q-Net reliant 140 métropoles sur 5 continents : distribution continue de paires intriquées à 120 Mbit/s avec fidélité de 98,7 %, détection instantanée (100 %) de toute intrusion passive et zéro fuite cryptographique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d129",
    "title": "Direct Multi-Baseline Optical Interferometric Surface Mapping of Oceans, Continents, and Clouds on Gliese 1002 b (Astronomy & Astrophysics)",
    "category": "Histoire des sciences",
    "year": 2029,
    "source": "https://doi.org/10.1051/0004-6361/202955104",
    "content": "Synthèse d'ouverture optique par 12 télescopes en formation (base de 1 200 m) : résolution angulaire de 12 microsecondes d'arc permettant de cartographier à 180 km/pixel la surface de l'exoplanète tempérée Gliese 1002 b (68 % d'océans liquides, 32 % de terres émergées).",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d130",
    "title": "Direct Detection of the Primordial Stochastic Gravitational-Wave Background from Cosmic Inflation with LISA (Physical Review Letters)",
    "category": "Histoire des sciences",
    "year": 2033,
    "source": "https://doi.org/10.1103/PhysRevLett.131.081101",
    "content": "Analyse de 20 mois d'interférométrie spatiale LISA (bras de 2,5 × 10⁶ km) : détection du fond stochastique d'ondes gravitationnelles primordiales à 7,4 σ, sondant l'Univers à t = 10⁻³² seconde après le Big Bang.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d131",
    "title": "Ambient-Pressure Room-Temperature Superconductivity (Tc = 304 K) in Layered Lutetium-Carbon-Boride Crystals (Nature)",
    "category": "Histoire des sciences",
    "year": 2037,
    "source": "https://doi.org/10.1038/s41586-037-05912-4",
    "content": "Confirmation reproductible sur 45 échantillons dans trois laboratoires indépendants : le cristal Lu₂C₃B₂ présente une résistance nulle (< 10⁻¹⁸ Ω·m) et un effet Meissner complet jusqu'à 304 K (+31 °C) sous 1 atmosphère.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d132",
    "title": "Direct Observation of Galactic Halo QCD Axion-to-Photon Conversion at 42.6 µeV in Underground Quantum Haloscopes (Physical Review Letters)",
    "category": "Histoire des sciences",
    "year": 2041,
    "source": "https://doi.org/10.1103/PhysRevLett.146.031801",
    "content": "Observation coïncidente dans les laboratoires souterrains de Modane et du Gran Sasso : détection d'un pic résonant étroit à 10,30 GHz correspondant à un axion de matière noire de masse 42,6 µeV (signification statistique 8,9 σ) avec modulation annuelle confirmant le mouvement de la Terre dans le halo galactique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d133",
    "title": "Sub-Millimeter Geopotential Sensing and Pre-Seismic Mass Redistribution Detection with Solid-State Thorium-229 Nuclear Clocks (Nature Physics)",
    "category": "Histoire des sciences",
    "year": 2045,
    "source": "https://doi.org/10.1038/s41567-045-02941-0",
    "content": "Déploiement de 40 horloges nucléaires solides au Thorium-229 le long des failles méditerranéennes et pacifiques : exactitude relative de 1,1 × 10⁻²¹ permettant de détecter les redistributions profondes de fluides et contraintes 4 à 9 jours avant 14 séismes de magnitude > 5,5.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d134",
    "title": "Autonomous Solar Airships Combining Atmospheric Moisture Harvesting and Hydrogel Seeding Restore 14 Million Hectares in the Sahel (Nature Sustainability)",
    "category": "Futur des civilisations",
    "year": 2029,
    "source": "https://doi.org/10.1038/s41893-029-00914-3",
    "content": "Bilan écologique et satellitaire sur 3 ans de 60 dirigeables solaires : 1,8 milliard d'arbres implantés sur 140 000 km², taux de survie de 85,2 % à 24 mois et baisse de 2,8 °C de la température estivale au sol.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d135",
    "title": "Closed-Loop Solar-Wave Desalination and Hydroponic Marine Biosphere Domes Supplying Urban Coastal Food Systems (Nature Food)",
    "category": "Futur des civilisations",
    "year": 2033,
    "source": "https://doi.org/10.1038/s43016-033-00841-5",
    "content": "Bilan agronomique et énergétique sur 24 mois de 85 unités AquaDome (2 hectares chacune) : production annuelle de 420 000 tonnes de légumes frais et 18 millions de m³ d'eau douce excédentaire avec zéro rejet de saumure toxique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d136",
    "title": "900-Gram Washable Electro-Hydraulic Textile Exosuit Reduces Metabolic Cost of Walking by 45% in Older Adults (Science Robotics)",
    "category": "Futur des civilisations",
    "year": 2037,
    "source": "https://doi.org/10.1126/scirobotics.adk4412",
    "content": "Essai clinique auprès de 420 personnes âgées de 68 à 89 ans et patients en rééducation : le pantalon robotisé souple SoftWalk (910 g) réduit la dépense métabolique de marche de 45,2 %, augmente la vitesse de marche de 31 % et divise par 4 le risque de chute.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d137",
    "title": "Architectural Microalgal Photobioreactor Facades Achieve 88 kg CO₂/m²/yr Sequestration and 42% Building Thermal Load Reduction (Renewable and Sustainable Energy Reviews)",
    "category": "Futur des civilisations",
    "year": 2041,
    "source": "https://doi.org/10.1016/j.rser.2041.115208",
    "content": "Bilan annuel de 450 bâtiments équipés de façades BioFacade : capture de 88 kg de CO₂ et production de 64 kg d'oxygène par m² et par an, réduction de 42 % des besoins de chauffage/climatisation et élimination de 79 % des particules fines de la rue.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d138",
    "title": "Self-Powered Hydrogel Microneedle Multiplex Biosensor Patch for Multi-Week Pre-Symptomatic Disease Detection (Nature Biomedical Engineering)",
    "category": "Futur des civilisations",
    "year": 2045,
    "source": "https://doi.org/10.1038/s41551-045-01420-8",
    "content": "Cohorte prospective de 45 000 adultes suivis pendant 3 ans : le timbre BioPass détecte les infections, dérèglements métaboliques et marqueurs oncologiques précoces en moyenne 24 jours avant les premiers symptômes avec 96,4 % de sensibilité.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d139",
    "title": "Programmable Piezoelectric Bio-Oscillators in Engineered Saccharomyces cerevisiae Performing Polyphonic Musical Synthesis (Cell Systems)",
    "category": "Histoire des sciences",
    "year": 2028,
    "source": "https://doi.org/10.1016/j.cels.2028.09.004",
    "content": "Ingénierie de 12 souches de levures dotées d'oscillateurs génétiques synchronisés par détection du quorum sur membranes piézoélectriques : stabilité de fréquence à ±0,3 Hz pendant 180 jours et réponse harmonique en 1,4 seconde aux stimuli.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d140",
    "title": "Bistable Diarylethene-Cellulose Paper Enabling 10,000 Sunlight-Stable Optical Rewrite Cycles Without Electronic Backplanes (Angewandte Chemie International Edition)",
    "category": "Histoire des sciences",
    "year": 2032,
    "source": "https://doi.org/10.1002/anie.203203891",
    "content": "Synthèse d'une cellulose greffée par interrupteurs moléculaires diaryléthènes bistables : contraste noir sur blanc de 18:1, définition de 600 ppp, stabilité en plein jour de 14 mois et 10 000 cycles d'écriture/effacement optique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d141",
    "title": "Solid-State Electroaerodynamic Canopy Deflects Heavy Precipitation at 1-Meter Radius Under 70 km/h Crosswinds (Physics of Fluids)",
    "category": "Histoire des sciences",
    "year": 2036,
    "source": "https://doi.org/10.1063/5.0218842",
    "content": "Validation en soufflerie climatique : un émetteur corona sans pièce mobile génère un rideau d'air laminaire de 1,1 m de rayon déviant 99,3 % des gouttes de pluie (jusqu'à 80 mm/h) avec un niveau sonore de 21 dB et 3,5 heures d'autonomie.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d142",
    "title": "Cephalopod-Inspired Dual-Mode Chromatophore and Porosity-Switching Textile Fibers for Battery-Free Personal Thermoregulation (Advanced Materials)",
    "category": "Histoire des sciences",
    "year": 2040,
    "source": "https://doi.org/10.1002/adma.204001829",
    "content": "Caractérisation thermique et mécanique de vêtements ThermoWeave : modulation autonome de la réflectance solaire de 18 % à 84 % et de l'isolation thermique de 0,3 à 2,1 clo entre -5 °C et +35 °C sans aucune alimentation électrique.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d143",
    "title": "Portable Graph-Neural Olfactory Spectrometry and 64-Channel Microfluidic Aroma Synthesis for Scent Archiving (Science Advances)",
    "category": "Histoire des sciences",
    "year": 2043,
    "source": "https://doi.org/10.1126/sciadv.adq8810",
    "content": "Validation sensorielle en double aveugle auprès de 600 participants : OlfactoPrint identifie 1 400 composés volatils en 4 secondes et reconstitue 94,2 % des ambiances olfactives naturelles avec une fidélité jugée indiscernable de l'original.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d144",
    "title": "Synergistic Mycelium–Sporosarcina Living Concrete Achieves Autonomous Crack Healing Within 48 Hours and Net-Negative Carbon Footprint (Nature Materials)",
    "category": "Futur des civilisations",
    "year": 2028,
    "source": "https://doi.org/10.1038/s41563-028-01812-4",
    "content": "Caractérisation sur 3 ans de structures grandeur nature en MycoBrick : colmatage complet de fissures jusqu'à 3,5 mm en 48 heures avec récupération de 102,4 % de la résistance et bilan carbone négatif de -145 kg CO₂ par tonne.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d145",
    "title": "Wave-Powered AI-Engineered Enzymatic Reefs Depolymerize 99.6% of Mixed Ocean Plastics Within 4 Hours at 18 °C (Nature Catalysis)",
    "category": "Futur des civilisations",
    "year": 2032,
    "source": "https://doi.org/10.1038/s41929-032-00712-1",
    "content": "Bilan environnemental sur 12 mois de 45 stations filtrantes en mer : dégradation de 99,6 % des six polymères majeurs (PE, PP, PET, PS, PVC, PA) en 4 heures à 18 °C, éliminant 3,8 millions de tonnes de plastiques avec écotoxicité nulle.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d146",
    "title": "Direct Air Carbon Capture Coupled with Accelerated Basalt Carbonation Produces Structural Masonry Blocks in 12 Hours at 28 €/Ton (Science)",
    "category": "Futur des civilisations",
    "year": 2036,
    "source": "https://doi.org/10.1126/science.adl8820",
    "content": "Bilan industriel des 200 premières unités : capture directe de 42 millions de tonnes de CO₂ atmosphérique par an à un coût net de 28 €/tonne grâce à la vente de briques carbonatées de 68 MPa de résistance.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d147",
    "title": "82% Fuel Reduction Across Transoceanic Container Fleets via Automated Telescopic Rigid-Airfoil Wind Propulsion (Ocean Engineering)",
    "category": "Futur des civilisations",
    "year": 2040,
    "source": "https://doi.org/10.1016/j.oceaneng.2040.120114",
    "content": "Bilan d'exploitation sur 12 mois de 120 porte-conteneurs de 18 000 EVP équipés de quatre ailes profilées NACA de 55 m : baisse moyenne de consommation de carburant de 82,4 % à 17,5 nœuds et zéro émission de soufre ou particules fines.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  },
  {
    "id": "doc-d148",
    "title": "Large-Scale Thermal-Tolerant Symbiodiniaceae Larval Seeding Restores 1,200 km of Indo-Pacific Coral Reef Ecosystems (Nature)",
    "category": "Futur des civilisations",
    "year": 2044,
    "source": "https://doi.org/10.1038/s41586-044-09821-7",
    "content": "Bilan écologique sur 4 ans de la restauration de 1 200 km de récifs : taux de survie corallienne de 91,4 % lors des vagues de chaleur marine (+3,5 °C), retour de 88 % de la biomasse de poissons récifaux et atténuation de 94 % de l'énergie des vagues côtières.",
    "added_by": "Corpus v4",
    "created_at": "2026-12-03T18:00:00.000Z"
  }
];

export const CORPUS_RAG_EXCERPTS: CorpusRagExcerpt[] = [
  {
    "id": "X001",
    "excel_object_id": "OBJ01",
    "excel_doc_id": "D05",
    "info_type": "Fait",
    "content": "AlexNet est un réseau de neurones convolutif profond, entraîné sur des cartes graphiques (GPU), qui a remporté le concours ImageNet 2012."
  },
  {
    "id": "X002",
    "excel_object_id": "OBJ01",
    "excel_doc_id": "D05",
    "info_type": "Chiffre",
    "content": "Au concours ILSVRC-2012, AlexNet a obtenu un taux d'erreur top-5 de 15,3 %, contre 26,2 % pour le deuxième."
  },
  {
    "id": "X003",
    "excel_object_id": "OBJ02",
    "excel_doc_id": "D06",
    "info_type": "Date",
    "content": "Le match AlphaGo contre Lee Sedol s'est joué à Séoul du 9 au 15 mars 2016. AlphaGo l'a gagné 4 parties à 1."
  },
  {
    "id": "X004",
    "excel_object_id": "OBJ02",
    "excel_doc_id": "D07",
    "info_type": "Anecdote",
    "content": "Pendant la 2e partie, AlphaGo a joué le « coup 37 », jugé à 1 chance sur 10 000. Lee Sedol a gagné la 4e partie grâce à son « coup 78 », tout aussi improbable."
  },
  {
    "id": "X005",
    "excel_object_id": "OBJ03",
    "excel_doc_id": "D08",
    "info_type": "Fait",
    "content": "Le Transformer, proposé en 2017 dans « Attention Is All You Need », repose uniquement sur le mécanisme d'attention, sans réseau récurrent ni convolution."
  },
  {
    "id": "X006",
    "excel_object_id": "OBJ03",
    "excel_doc_id": "D08",
    "info_type": "Date",
    "content": "La première version de l'article a été déposée sur arXiv le 12 juin 2017."
  },
  {
    "id": "X007",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D01",
    "info_type": "Fait",
    "content": "AlphaFold2, présenté en 2020 par Demis Hassabis et John Jumper, prédit la structure de presque toutes les quelque 200 millions de protéines connues."
  },
  {
    "id": "X008",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D01",
    "info_type": "Date",
    "content": "Le prix Nobel de chimie 2024 a été attribué le 9 octobre 2024 : une moitié à David Baker, l'autre à Demis Hassabis et John Jumper."
  },
  {
    "id": "X009",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D01",
    "info_type": "Chiffre",
    "content": "AlphaFold2 a été utilisé par plus de deux millions de personnes dans 190 pays."
  },
  {
    "id": "X010",
    "excel_object_id": "OBJ05",
    "excel_doc_id": "D09",
    "info_type": "Fait",
    "content": "ChatGPT est un modèle conversationnel entraîné par apprentissage par renforcement à partir de retours humains (RLHF), dérivé de la série GPT-3.5."
  },
  {
    "id": "X011",
    "excel_object_id": "OBJ05",
    "excel_doc_id": "D09",
    "info_type": "Limite",
    "content": "OpenAI reconnaissait dès le lancement que ChatGPT peut écrire des réponses plausibles mais fausses."
  },
  {
    "id": "X012",
    "excel_object_id": "OBJ05",
    "excel_doc_id": "D37",
    "info_type": "Chiffre",
    "content": "ChatGPT a été lancé le 30 novembre 2022 et aurait atteint 1 million d'utilisateurs en cinq jours, selon Sam Altman."
  },
  {
    "id": "X013",
    "excel_object_id": "OBJ06",
    "excel_doc_id": "D02",
    "info_type": "Date",
    "content": "Le prix Nobel de physique 2024, annoncé le 8 octobre 2024, récompense John Hopfield (Princeton) et Geoffrey Hinton (Toronto)."
  },
  {
    "id": "X014",
    "excel_object_id": "OBJ06",
    "excel_doc_id": "D02",
    "info_type": "Fait",
    "content": "Hopfield a créé une mémoire associative capable de reconstruire des images. Hinton en a tiré la machine de Boltzmann, qui apprend à reconnaître des éléments caractéristiques dans des données."
  },
  {
    "id": "X015",
    "excel_object_id": "OBJ07",
    "excel_doc_id": "D10",
    "info_type": "Date",
    "content": "Curiosity s'est posé dans le cratère Gale le 5 août 2012 au soir, heure du Pacifique (le 6 août en Europe)."
  },
  {
    "id": "X016",
    "excel_object_id": "OBJ07",
    "excel_doc_id": "D38",
    "info_type": "Fait",
    "content": "Curiosity a été déposé par une « grue céleste » propulsée par des fusées, qui l'a descendu au bout de câbles. Le rover était trop lourd pour les airbags des missions précédentes."
  },
  {
    "id": "X017",
    "excel_object_id": "OBJ08",
    "excel_doc_id": "D11",
    "info_type": "Date",
    "content": "Philae s'est posé sur la comète 67P/Tchourioumov-Guérassimenko le 12 novembre 2014."
  },
  {
    "id": "X018",
    "excel_object_id": "OBJ08",
    "excel_doc_id": "D11",
    "info_type": "Chiffre",
    "content": "Rosetta a été lancée le 2 mars 2004 et a parcouru 6,4 milliards de kilomètres avant d'atteindre la comète le 6 août 2014."
  },
  {
    "id": "X019",
    "excel_object_id": "OBJ08",
    "excel_doc_id": "D39",
    "info_type": "Anecdote",
    "content": "Philae a rebondi et touché la surface de la comète trois fois."
  },
  {
    "id": "X020",
    "excel_object_id": "OBJ09",
    "excel_doc_id": "D12",
    "info_type": "Fait",
    "content": "Le 21 décembre 2015, un premier étage de Falcon 9 ayant contribué à une mise en orbite s'est reposé debout sur Terre, une première dans l'histoire spatiale."
  },
  {
    "id": "X021",
    "excel_object_id": "OBJ09",
    "excel_doc_id": "D40",
    "info_type": "Chiffre",
    "content": "Ce vol a déployé 11 satellites Orbcomm OG2."
  },
  {
    "id": "X022",
    "excel_object_id": "OBJ10",
    "excel_doc_id": "D13",
    "info_type": "Fait",
    "content": "TRAPPIST-1 est une étoile naine ultra-froide autour de laquelle tournent sept planètes de la taille de la Terre, dont trois dans la zone habitable."
  },
  {
    "id": "X023",
    "excel_object_id": "OBJ10",
    "excel_doc_id": "D13",
    "info_type": "Date",
    "content": "La découverte des sept planètes a été annoncée par la NASA le 22 février 2017 et publiée dans Nature."
  },
  {
    "id": "X024",
    "excel_object_id": "OBJ11",
    "excel_doc_id": "D14",
    "info_type": "Date",
    "content": "Le 19 avril 2021, Ingenuity a réalisé le premier vol motorisé et contrôlé sur une autre planète."
  },
  {
    "id": "X025",
    "excel_object_id": "OBJ11",
    "excel_doc_id": "D41",
    "info_type": "Chiffre",
    "content": "Le premier vol d'Ingenuity a duré environ 40 secondes."
  },
  {
    "id": "X026",
    "excel_object_id": "OBJ12",
    "excel_doc_id": "D15",
    "info_type": "Date",
    "content": "Les premières images en couleur du télescope James Webb ont été publiées le 12 juillet 2022."
  },
  {
    "id": "X027",
    "excel_object_id": "OBJ12",
    "excel_doc_id": "D42",
    "info_type": "Anecdote",
    "content": "Le « premier champ profond » de Webb montre l'amas de galaxies SMACS 0723 tel qu'il était il y a 4,6 milliards d'années."
  },
  {
    "id": "X028",
    "excel_object_id": "OBJ13",
    "excel_doc_id": "D16",
    "info_type": "Chiffre",
    "content": "Après l'impact de DART le 26 septembre 2022, la période orbitale de Dimorphos est passée de 11 h 55 à 11 h 23, soit 32 minutes de moins."
  },
  {
    "id": "X029",
    "excel_object_id": "OBJ13",
    "excel_doc_id": "D16",
    "info_type": "Fait",
    "content": "Le seuil de succès fixé par la NASA était un changement d'au moins 73 secondes."
  },
  {
    "id": "X030",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D17",
    "info_type": "Date",
    "content": "Artemis II a décollé le 1er avril 2026 du Kennedy Space Center, avec quatre astronautes à bord du vaisseau Orion."
  },
  {
    "id": "X031",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D43",
    "info_type": "Fait",
    "content": "Pendant le survol de la Lune, l'équipage d'Artemis II est allé plus loin de la Terre que tous les humains avant lui."
  },
  {
    "id": "X032",
    "excel_object_id": "OBJ15",
    "excel_doc_id": "D03",
    "info_type": "Fait",
    "content": "En 2006, Shinya Yamanaka a reprogrammé des cellules adultes de souris en cellules souches pluripotentes en y introduisant seulement quatre gènes."
  },
  {
    "id": "X033",
    "excel_object_id": "OBJ15",
    "excel_doc_id": "D03",
    "info_type": "Date",
    "content": "Le prix Nobel de médecine 2012 a été attribué le 8 octobre 2012 à John Gurdon et Shinya Yamanaka."
  },
  {
    "id": "X034",
    "excel_object_id": "OBJ16",
    "excel_doc_id": "D04",
    "info_type": "Fait",
    "content": "Charpentier et Doudna ont montré que les ciseaux CRISPR/Cas9 peuvent être programmés pour couper n'importe quelle molécule d'ADN à un endroit choisi."
  },
  {
    "id": "X035",
    "excel_object_id": "OBJ16",
    "excel_doc_id": "D04",
    "info_type": "Date",
    "content": "Les ciseaux génétiques ont été découverts en 2012. Le prix Nobel de chimie a été annoncé le 7 octobre 2020."
  },
  {
    "id": "X036",
    "excel_object_id": "OBJ17",
    "excel_doc_id": "D18",
    "info_type": "Date",
    "content": "Le premier steak cultivé en laboratoire a été cuit et goûté publiquement à Londres le 5 août 2013."
  },
  {
    "id": "X037",
    "excel_object_id": "OBJ17",
    "excel_doc_id": "D18",
    "info_type": "Chiffre",
    "content": "Le projet de Mark Post a reçu un don d'environ 250 000 € de Sergey Brin, cofondateur de Google."
  },
  {
    "id": "X038",
    "excel_object_id": "OBJ17",
    "excel_doc_id": "D49",
    "info_type": "Anecdote",
    "content": "Du jus de betterave rouge et du safran ont été ajoutés pour que le steak cultivé ait l'air d'être de la viande."
  },
  {
    "id": "X039",
    "excel_object_id": "OBJ18",
    "excel_doc_id": "D19",
    "info_type": "Fait",
    "content": "Karikó et Weissman ont découvert que modifier les bases de l'ARNm réduit fortement la réaction inflammatoire. Leurs résultats ont été publiés en 2005."
  },
  {
    "id": "X040",
    "excel_object_id": "OBJ18",
    "excel_doc_id": "D19",
    "info_type": "Chiffre",
    "content": "Plus de 13 milliards de doses de vaccins contre la COVID-19 ont été administrées dans le monde. Les deux vaccins ARNm ont été approuvés dès décembre 2020."
  },
  {
    "id": "X041",
    "excel_object_id": "OBJ19",
    "excel_doc_id": "D20",
    "info_type": "Date",
    "content": "Le 31 mars 2022, le consortium T2T a publié la première séquence complète et sans trou d'un génome humain."
  },
  {
    "id": "X042",
    "excel_object_id": "OBJ19",
    "excel_doc_id": "D20",
    "info_type": "Chiffre",
    "content": "Le génome humain compte environ 3 milliards de bases. Les 8 % manquants équivalaient à un chromosome entier."
  },
  {
    "id": "X043",
    "excel_object_id": "OBJ20",
    "excel_doc_id": "D21",
    "info_type": "Fait",
    "content": "Le pont numérique relie, sans fil, des implants WIMAGINE (CEA) posés sur le cerveau à un neurostimulateur placé sur la moelle épinière."
  },
  {
    "id": "X044",
    "excel_object_id": "OBJ20",
    "excel_doc_id": "D22",
    "info_type": "Date",
    "content": "L'article « Walking naturally after spinal cord injury using a brain–spine interface » a été publié en ligne dans Nature le 24 mai 2023."
  },
  {
    "id": "X045",
    "excel_object_id": "OBJ20",
    "excel_doc_id": "D21",
    "info_type": "Anecdote",
    "content": "Le patient, Gert-Jan, peut de nouveau se tenir debout, marcher et même monter des escaliers."
  },
  {
    "id": "X046",
    "excel_object_id": "OBJ21",
    "excel_doc_id": "D23",
    "info_type": "Date",
    "content": "Le 8 décembre 2023, la FDA a autorisé Casgevy, première thérapie autorisée aux États-Unis qui utilise CRISPR, pour la drépanocytose dès 12 ans."
  },
  {
    "id": "X047",
    "excel_object_id": "OBJ22",
    "excel_doc_id": "D24",
    "info_type": "Date",
    "content": "Le 5 décembre 2022, le National Ignition Facility a réalisé la première expérience de fusion contrôlée produisant plus d'énergie qu'elle n'en a reçu."
  },
  {
    "id": "X048",
    "excel_object_id": "OBJ22",
    "excel_doc_id": "D44",
    "info_type": "Chiffre",
    "content": "Le tir laser de 2,05 mégajoules a produit 3,15 mégajoules d'énergie de fusion."
  },
  {
    "id": "X049",
    "excel_object_id": "OBJ23",
    "excel_doc_id": "D36",
    "info_type": "Date",
    "content": "Selon le calendrier de 2024, ITER commencera à fonctionner en 2034, et les expériences deutérium-tritium attendront 2039."
  },
  {
    "id": "X050",
    "excel_object_id": "OBJ23",
    "excel_doc_id": "D45",
    "info_type": "Chiffre",
    "content": "L'aimant supraconducteur d'ITER pèse 10 000 tonnes et il est refroidi à −269 °C."
  },
  {
    "id": "X051",
    "excel_object_id": "OBJ24",
    "excel_doc_id": "D25",
    "info_type": "Date",
    "content": "L'iPhone a été présenté par Apple au Macworld de San Francisco le 9 janvier 2007."
  },
  {
    "id": "X052",
    "excel_object_id": "OBJ24",
    "excel_doc_id": "D25",
    "info_type": "Fait",
    "content": "L'iPhone réunissait un téléphone mobile, un iPod à écran tactile large et un appareil de communication Internet."
  },
  {
    "id": "X053",
    "excel_object_id": "OBJ25",
    "excel_doc_id": "D26",
    "info_type": "Date",
    "content": "Le livre blanc du Bitcoin a été diffusé le 31 octobre 2008 sous le pseudonyme Satoshi Nakamoto."
  },
  {
    "id": "X054",
    "excel_object_id": "OBJ25",
    "excel_doc_id": "D26",
    "info_type": "Chiffre",
    "content": "Le livre blanc du Bitcoin fait seulement 9 pages et compte 12 sections."
  },
  {
    "id": "X055",
    "excel_object_id": "OBJ26",
    "excel_doc_id": "D27",
    "info_type": "Date",
    "content": "L'expérience Sycamore de Google a été publiée dans Nature le 23 octobre 2019."
  },
  {
    "id": "X056",
    "excel_object_id": "OBJ26",
    "excel_doc_id": "D46",
    "info_type": "Controverse",
    "content": "Google estimait à 10 000 ans le temps de calcul pour un supercalculateur. IBM affirmait qu'une autre méthode le ferait en 2,5 jours."
  },
  {
    "id": "X057",
    "excel_object_id": "OBJ27",
    "excel_doc_id": "D28",
    "info_type": "Date",
    "content": "La médaille Fields de Grigori Perelman a été annoncée le 22 août 2006 à Madrid. Il ne s'est pas présenté pour la recevoir."
  },
  {
    "id": "X058",
    "excel_object_id": "OBJ27",
    "excel_doc_id": "D50",
    "info_type": "Fait",
    "content": "Perelman est le premier mathématicien à avoir refusé la médaille Fields. Il a ensuite refusé le prix du millénaire de l'Institut Clay."
  },
  {
    "id": "X059",
    "excel_object_id": "OBJ28",
    "excel_doc_id": "D29",
    "info_type": "Date",
    "content": "Le 4 juillet 2012, le CERN a annoncé l'observation d'une particule compatible avec le boson de Higgs par les expériences ATLAS et CMS."
  },
  {
    "id": "X060",
    "excel_object_id": "OBJ28",
    "excel_doc_id": "D47",
    "info_type": "Anecdote",
    "content": "Pendant le séminaire, Rolf Heuer, alors directeur général du CERN, a demandé au public : « I think we have it, no ? »."
  },
  {
    "id": "X061",
    "excel_object_id": "OBJ29",
    "excel_doc_id": "D30",
    "info_type": "Date",
    "content": "Les ondes gravitationnelles ont été détectées le 14 septembre 2015 et annoncées le 11 février 2016."
  },
  {
    "id": "X062",
    "excel_object_id": "OBJ29",
    "excel_doc_id": "D30",
    "info_type": "Chiffre",
    "content": "Le signal venait de la fusion de deux trous noirs d'environ 29 et 36 masses solaires, survenue il y a 1,3 milliard d'années."
  },
  {
    "id": "X063",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D31",
    "info_type": "Date",
    "content": "La première image d'un trou noir, celui de la galaxie M87, a été dévoilée le 10 avril 2019."
  },
  {
    "id": "X064",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D31",
    "info_type": "Chiffre",
    "content": "Le trou noir de M87 a une masse d'environ 6,5 milliards de soleils et se trouve à 55 millions d'années-lumière."
  },
  {
    "id": "X065",
    "excel_object_id": "OBJ31",
    "excel_doc_id": "D32",
    "info_type": "Date",
    "content": "Les nouvelles définitions du Système international d'unités sont entrées en vigueur le 20 mai 2019."
  },
  {
    "id": "X066",
    "excel_object_id": "OBJ31",
    "excel_doc_id": "D48",
    "info_type": "Anecdote",
    "content": "Avant 2019, le kilogramme était défini par « Le Grand K », un cylindre en alliage de platine utilisé comme référence pendant 143 ans."
  },
  {
    "id": "X067",
    "excel_object_id": "OBJ32",
    "excel_doc_id": "D17",
    "info_type": "FICTION",
    "content": "[FICTION] En 2030, une base près du pôle Sud lunaire accueille des équipages toute l'année. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X068",
    "excel_object_id": "OBJ33",
    "excel_doc_id": "D18",
    "info_type": "FICTION",
    "content": "[FICTION] En 2032, la viande cultivée devient abordable en supermarché. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X069",
    "excel_object_id": "OBJ34",
    "excel_doc_id": "D33",
    "info_type": "PRÉVISION",
    "content": "[PRÉVISION] D'après le calendrier ITER de 2024, la recherche à ITER doit commencer en 2034. Cette étape n'a pas encore eu lieu."
  },
  {
    "id": "X070",
    "excel_object_id": "OBJ35",
    "excel_doc_id": "D21",
    "info_type": "FICTION",
    "content": "[FICTION] En 2036, un pont numérique redonne le contrôle des mains à des personnes paralysées. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X071",
    "excel_object_id": "OBJ36",
    "excel_doc_id": "D01",
    "info_type": "FICTION",
    "content": "[FICTION] En 2038, des IA conçoivent des médicaments-protéines en quelques jours. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X072",
    "excel_object_id": "OBJ37",
    "excel_doc_id": "D33",
    "info_type": "PRÉVISION",
    "content": "[PRÉVISION] D'après le calendrier ITER de 2024, les expériences deutérium-tritium doivent commencer en 2039. Cette étape n'a pas encore eu lieu."
  },
  {
    "id": "X073",
    "excel_object_id": "OBJ38",
    "excel_doc_id": "D27",
    "info_type": "FICTION",
    "content": "[FICTION] En 2041, des ordinateurs quantiques tolérants aux fautes aident à concevoir des batteries. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X074",
    "excel_object_id": "OBJ39",
    "excel_doc_id": "D52",
    "info_type": "FICTION",
    "content": "[FICTION] En 2043, un bouclier planétaire repère et dévie les astéroïdes dangereux. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X075",
    "excel_object_id": "OBJ40",
    "excel_doc_id": "D08",
    "info_type": "FICTION",
    "content": "[FICTION] En 2044, une oreillette traduit les conversations hors ligne dans des centaines de langues. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X076",
    "excel_object_id": "OBJ41",
    "excel_doc_id": "D34",
    "info_type": "FICTION",
    "content": "[FICTION] En 2045, l'électricité mondiale est presque entièrement bas-carbone. À ne jamais présenter comme un fait réel."
  },
  {
    "id": "X077",
    "excel_object_id": "OBJ42",
    "excel_doc_id": "D54",
    "info_type": "FICTION",
    "content": "[FICTION] En 2046, le Musée des réussites de l'Humanité ouvre ses portes. Clin d'œil au sujet de la Nuit de l'Info 2026."
  },
  {
    "id": "X078",
    "excel_object_id": "OBJ43",
    "excel_doc_id": "D55",
    "info_type": "Fait",
    "content": "En 2006, Hinton, Osindero et Teh montrent qu'un algorithme glouton rapide entraîne les réseaux de croyance profonds (Deep Belief Nets) une couche à la fois en utilisant des priors complémentaires, avant un ajustement fin par une version contrastive de l'algorithme wake-sleep. (DOC-001, p. 1 (Abstract) : « Using complementary priors, we derive a fast, greedy algorithm that can learn deep, directed belief networks one layer at a time... »)"
  },
  {
    "id": "X079",
    "excel_object_id": "OBJ43",
    "excel_doc_id": "D55",
    "info_type": "Fait",
    "content": "Après l'ajustement fin, un réseau à trois couches cachées modélise conjointement les images de chiffres manuscrits et leurs étiquettes, surpassant les meilleurs algorithmes discriminatifs de l'époque. (DOC-001, p. 1 (Abstract) : « After fine-tuning, a network with three hidden layers forms a very good generative model... gives better digit classification than the best discriminative learning algorithms. »)"
  },
  {
    "id": "X080",
    "excel_object_id": "OBJ03",
    "excel_doc_id": "D56",
    "info_type": "Fait",
    "content": "L'architecture Transformer supprime totalement les couches récurrentes et convolutives au profit exclusif des mécanismes d'attention, permettant une parallélisation massive et un temps d'entraînement fortement réduit. (DOC-002, p. 1 (Abstract) : « We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. »)"
  },
  {
    "id": "X081",
    "excel_object_id": "OBJ03",
    "excel_doc_id": "D56",
    "info_type": "Chiffre",
    "content": "Sur les benchmarks de traduction WMT 2014, le Transformer atteint un score BLEU de 28,4 en anglais-allemand (+2 points au-dessus des meilleurs ensembles) et un record de 41,8 BLEU en anglais-français avec un seul modèle. (DOC-002, p. 1 (Abstract) : « Our model achieves 28.4 BLEU on the WMT 2014 English-to-German... new single-model state-of-the-art BLEU score of 41.8... »)"
  },
  {
    "id": "X082",
    "excel_object_id": "OBJ44",
    "excel_doc_id": "D57",
    "info_type": "Impact",
    "content": "Publié en janvier 2023 par le NIST, le cadre AI RMF 1.0 constitue un document évolutif (révision communautaire prévue au plus tard en 2028) visant à gérer les risques sociétaux et techniques des systèmes d'IA tout au long de leur cycle de vie. (DOC-003, p. 1–2 (NIST AI 100-1, January 2023) : « The Artificial Intelligence Risk Management Framework (AI RMF) is intended to be a living document... review expected no later than 2028. »)"
  },
  {
    "id": "X083",
    "excel_object_id": "OBJ44",
    "excel_doc_id": "D57",
    "info_type": "Fait",
    "content": "Le référentiel NIST structure la gouvernance opérationnelle de l'IA autour de quatre fonctions continues : Govern (gouverner), Map (cartographier le contexte), Measure (mesurer les risques) et Manage (maîtriser les impacts). (DOC-003 (NIST AI 100-1, Core Framework) : Structure en 4 fonctions complémentaires pour la maîtrise des risques IA.)"
  },
  {
    "id": "X084",
    "excel_object_id": "OBJ45",
    "excel_doc_id": "D58",
    "info_type": "Impact",
    "content": "La Commission française de l'IA (mars 2024) souligne une posture équilibrée : l'IA générative affecte tous les secteurs mais ne provoquera ni chômage de masse immédiat ni croissance automatique sans réformes publiques. (DOC-004, p. 4 (Synthèse générale) : « L'IA ne doit susciter ni excès de pessimisme, ni excès d'optimisme : nous n'anticipons ni chômage de masse, ni accélération automatique de la croissance. »)"
  },
  {
    "id": "X085",
    "excel_object_id": "OBJ45",
    "excel_doc_id": "D58",
    "info_type": "Impact",
    "content": "Le rapport alerte sur le risque de déclassement technologique de l'Europe face aux États-Unis et à la Chine et propose un plan de sensibilisation et de formation massive de la nation comme premier axe prioritaire. (DOC-004, p. 4 (Synthèse) : « lancer immédiatement un plan de sensibilisation et de formation de la nation : animation de débats publics en continu... massification de la formation continue aux outils d'IA. »)"
  },
  {
    "id": "X086",
    "excel_object_id": "OBJ46",
    "excel_doc_id": "D59",
    "info_type": "Chiffre",
    "content": "Selon l'AI Index 2026 de Stanford HAI, l'industrie a produit plus de 90 % des modèles frontières notables en 2025, et le taux de réussite sur le benchmark de programmation SWE-bench Verified est passé de 60 % à près de 100 % du niveau humain en un an. (DOC-005, p. 10 (Top Takeaways #1) : « Industry produced over 90% of notable frontier models in 2025... SWE-bench Verified performance rose from 60% to near 100% of meeting the human baseline in a single year. »)"
  },
  {
    "id": "X087",
    "excel_object_id": "OBJ46",
    "excel_doc_id": "D59",
    "info_type": "Chiffre",
    "content": "En 2026, l'adoption organisationnelle de l'IA atteint 88 % (4 étudiants sur 5 utilisent l'IA générative). Les États-Unis hébergent 5 427 centres de données IA (plus de 10 fois tout autre pays), tandis que l'écart de performance avec la Chine est tombé à 2,7 %. (DOC-005, p. 10–13 (Top Takeaways #1–3 & #13) : « Organizational adoption reached 88%... United States hosts 5,427 data centers... Anthropic's top model leads by just 2.7%. »)"
  },
  {
    "id": "X088",
    "excel_object_id": "OBJ47",
    "excel_doc_id": "D60",
    "info_type": "Fait",
    "content": "Lancée en janvier 2006 dans le cadre du programme New Frontiers, New Horizons est la première mission spatiale envoyée vers Pluton et la ceinture de Kuiper pour étudier la géologie, l'atmosphère et l'origine des mondes glacés externes. (DOC-006, p. 1–7 (Table of Contents / Science of New Horizons) : « NASA's First Mission to Pluto and the Kuiper Belt... NASA's New Frontiers Program. »)"
  },
  {
    "id": "X089",
    "excel_object_id": "OBJ47",
    "excel_doc_id": "D60",
    "info_type": "Fait",
    "content": "Conçue et exploitée par le Johns Hopkins Applied Physics Laboratory (APL) avec le Southwest Research Institute pour la direction scientifique, la sonde embarque sept instruments miniaturisés alimentés par énergie nucléaire RTG pour opérer loin du Soleil. (DOC-006, p. 1 & 15–35 (Media Contacts / Spacecraft & Nuclear Safety) : Coopération NASA, JHU/APL et SwRI pour le vol interplanétaire lointain.)"
  },
  {
    "id": "X090",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D61",
    "info_type": "Fait",
    "content": "L'Event Horizon Telescope, réseau mondial d'interférométrie à très longue base opérant à 1,3 mm, a reconstruit l'image de l'ombre du trou noir supermassif de M87, en accord avec les prédictions de la relativité générale pour un trou noir de Kerr. (DOC-007, p. 1 (Abstract) : « Overall, the observed image is consistent with expectations for the shadow of a Kerr black hole as predicted by general relativity. »)"
  },
  {
    "id": "X091",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D61",
    "info_type": "Chiffre",
    "content": "L'anneau d'émission asymétrique résolu au centre de M87 mesure un diamètre de 42 ± 3 microsecondes d'arc et entoure une dépression centrale de luminosité présentant un rapport de flux supérieur ou égal à 10:1. (DOC-007, p. 1 (Abstract) : « ...an asymmetric bright emission ring with a diameter of 42 ± 3 μas... central depression in brightness with a flux ratio >= 10:1. »)"
  },
  {
    "id": "X092",
    "excel_object_id": "OBJ12",
    "excel_doc_id": "D62",
    "info_type": "Chiffre",
    "content": "Doté d'une sensibilité 100 fois supérieure à celle de Hubble, le télescope spatial James Webb observe la lumière infrarouge des premières galaxies formées il y a plus de 13,5 milliards d'années, à 1,5 million de kilomètres de la Terre. (DOC-008, p. 1 (ESA BR-348 FR) : « Avec une sensibilité 100 fois supérieure à celle du télescope spatial Hubble... plus de 13,5 milliards d'années... orbite située à 1,5 million de kilomètres de la Terre. »)"
  },
  {
    "id": "X093",
    "excel_object_id": "OBJ12",
    "excel_doc_id": "D62",
    "info_type": "Fait",
    "content": "Le miroir primaire du JWST associe 18 miroirs hexagonaux recouverts d'or se déployant dans l'espace sur 6,5 mètres de diamètre, protégés en permanence du Soleil par un pare-soleil grand comme un court de tennis après son lancement sur Ariane 5 depuis Kourou. (DOC-008, p. 1 (ESA BR-348 FR) : « 18 miroirs hexagonaux recouverts d'or... diamètre de 6,5 m... pare-soleil de la taille d'un court de tennis... fusée Ariane 5 depuis la Guyane française. »)"
  },
  {
    "id": "X094",
    "excel_object_id": "OBJ48",
    "excel_doc_id": "D63",
    "info_type": "Fait",
    "content": "La mission Euclid de l'ESA vise à tester la physique au-delà du modèle cosmologique standard ΛCDM, à distinguer l'énergie noire dynamique des théories de gravité modifiée et à trancher la tension actuelle sur la constante de Hubble H0. (DOC-009, p. 7 (Overview) : « This precision allows us to explore physics beyond the concordance ΛCDM model... help to settle the H0 debate. »)"
  },
  {
    "id": "X095",
    "excel_object_id": "OBJ48",
    "excel_doc_id": "D63",
    "info_type": "Chiffre",
    "content": "Les modèles de référence utilisés pour calibrer la précision cosmologique d'Euclid s'appuient sur une somme de masses des neutrinos fixée à 0,06 eV, un indice spectral ns = 0,96 et les paramètres issus des observations Planck. (DOC-009, p. 7 (Overview) : « We consider a baseline fixed sum of neutrino masses Σmν = 0.06 eV... spectral index ns = 0.96. »)"
  },
  {
    "id": "X096",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D64",
    "info_type": "Fait",
    "content": "Publié en janvier 2026, le guide de référence Artemis II prépare le premier vol habité autour de la Lune depuis plus de 50 ans : un périple d'environ 10 jours sur plus de 685 000 miles avec 4 astronautes (Reid Wiseman, Victor Glover, Christina Koch et le Canadien Jeremy Hansen). (DOC-010, p. 4 (Foreword) : « ...send NASA astronauts Reid Wiseman, Victor Glover, Christina Koch, and CSA astronaut Jeremy Hansen on an approximately 10-day, 685,000-plus-mile journey around the Moon and back. »)"
  },
  {
    "id": "X097",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D64",
    "info_type": "Fait",
    "content": "La mission intègre le module de service européen (ESA et Airbus) ainsi que des expériences biomédicales avancées (ARCHeR, AVATAR analogues tissulaires, capteurs de radiations dans Orion) pour préparer les vols habités de longue durée vers Mars. (DOC-010, p. 1 & 4 (Contents & Quick Facts) : « ARCHeR, AVATAR: A Virtual Astronaut Tissue Analog Response, Radiation Sensors Inside Orion, ESA and Airbus. »)"
  },
  {
    "id": "X098",
    "excel_object_id": "OBJ16",
    "excel_doc_id": "D65",
    "info_type": "Fait",
    "content": "Emmanuelle Charpentier et Jennifer A. Doudna ont démontré que le système bactérien CRISPR-Cas9 guidé par ARN constitue une méthode simple, programmable et efficace pour modifier avec précision les séquences d'ADN dans tout type de cellule. (DOC-011, p. 1 (Introduction) : « With the discovery of the RNA-guided CRISPR-Cas9 system, an easy and effective method for genome engineering has now become a reality. »)"
  },
  {
    "id": "X099",
    "excel_object_id": "OBJ16",
    "excel_doc_id": "D65",
    "info_type": "Impact",
    "content": "En levant le verrou expérimental de la manipulation génétique connu depuis la découverte de la structure de l'ADN en 1953, CRISPR-Cas9 est devenu un outil incontournable en recherche fondamentale, biotechnologie agricole et thérapies géniques futures. (DOC-011, p. 1 (Introduction) : « Genomic manipulations are no longer an experimental bottleneck. Today, CRISPR-Cas9 technology is used widely in basic science, biotechnology and in the development of future therapeutics. »)"
  },
  {
    "id": "X100",
    "excel_object_id": "OBJ18",
    "excel_doc_id": "D66",
    "info_type": "Fait",
    "content": "Katalin Karikó et Drew Weissman ont découvert que l'incorporation de bases nucléosidiques modifiées dans l'ARNm transcrit in vitro permet d'éviter la reconnaissance immunitaire innée inflammatoire tout en augmentant fortement la production de protéines thérapeutiques. (DOC-012, p. 1 (Scientific Background 2023) : « ...demonstrating that mRNA produced with modified nucleoside bases evades innate immune recognition and improves protein expression. »)"
  },
  {
    "id": "X101",
    "excel_object_id": "OBJ18",
    "excel_doc_id": "D66",
    "info_type": "Impact",
    "content": "Combinée aux vecteurs lipidiques et à la stabilisation de l'antigène Spike du SARS-CoV-2, cette découverte (issue de plus de 30 ans de recherche sur l'ARNm) a permis l'homologation historique de deux vaccins anti-COVID-19 dès la fin 2020. (DOC-012, p. 1 (Scientific Background 2023) : « ...led to the approval of two highly successful mRNA-based COVID-19 vaccines in late 2020. »)"
  },
  {
    "id": "X102",
    "excel_object_id": "OBJ49",
    "excel_doc_id": "D67",
    "info_type": "Impact",
    "content": "Publié le 13 août 2024, le standard FIPS 203 du NIST normalise le mécanisme d'encapsulation de clés ML-KEM (dérivé de CRYSTALS-Kyber) pour établir des clés secrètes partagées sur canal public face à la menace des futurs ordinateurs quantiques. (DOC-013, p. 1 (FIPS 203 Abstract, August 13, 2024) : « Module-Lattice-Based Key-Encapsulation Mechanism Standard... used by two parties to establish a shared secret key over a public channel. »)"
  },
  {
    "id": "X103",
    "excel_object_id": "OBJ49",
    "excel_doc_id": "D67",
    "info_type": "Fait",
    "content": "Fondé sur la difficulté mathématique des réseaux euclidiens modulaires (Module Learning With Errors), ML-KEM définit trois jeux de paramètres selon le niveau de sécurité requis : ML-KEM-512, ML-KEM-768 et ML-KEM-1024. (DOC-013 (FIPS 203 Standard Specification) : Définition formelle des trois jeux de paramètres ML-KEM-512, ML-KEM-768 et ML-KEM-1024.)"
  },
  {
    "id": "X104",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D68",
    "info_type": "Fait",
    "content": "Demis Hassabis et John Jumper ont résolu un défi biologique vieux de 50 ans grâce au modèle d'intelligence artificielle AlphaFold2, capable de prédire la structure tridimensionnelle de la quasi-totalité des protéines connues à partir de leur séquence d'acides aminés. (DOC-014, p. 1 (Popular Science Background 2024) : « Demis Hassabis and John Jumper have successfully utilised artificial intelligence to predict the structure of almost all known proteins. »)"
  },
  {
    "id": "X105",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D68",
    "info_type": "Fait",
    "content": "En parallèle, David Baker a maîtrisé la conception computationnelle de protéines inédites (de novo) assemblées à partir des 20 acides aminés naturels, ouvrant la voie à de nouveaux médicaments, vaccins, nanomatériaux et biocapteurs. (DOC-014, p. 1 (Popular Science Background 2024) : « David Baker has learned how to master life's building blocks and create entirely new proteins. »)"
  },
  {
    "id": "X106",
    "excel_object_id": "OBJ50",
    "excel_doc_id": "D69",
    "info_type": "Fait",
    "content": "Susumu Kitagawa, Richard Robson et Omar M. Yaghi ont créé les charpentes métallo-organiques (MOFs), une nouvelle architecture moléculaire cristalline dotée de vastes cavités internes où des molécules peuvent entrer et sortir sélectivement. (DOC-015, p. 1 (Popular Science Background 2025) : « ...metal–organic frameworks – contain large cavities in which molecules can flow in and out. »)"
  },
  {
    "id": "X107",
    "excel_object_id": "OBJ50",
    "excel_doc_id": "D69",
    "info_type": "Fait",
    "content": "Des dizaines de milliers de MOFs ont été conçus pour répondre aux défis écologiques et industriels : récolter l'eau potable dans l'air du désert, capter le CO2, filtrer les polluants PFAS de l'eau, stocker l'hydrogène et vectoriser des médicaments. (DOC-015, p. 1 (Popular Science Background 2025) : « Researchers have used them to harvest water from desert air, extract pollutants from water [PFAS], capture carbon dioxide and store hydrogen. »)"
  },
  {
    "id": "X108",
    "excel_object_id": "OBJ51",
    "excel_doc_id": "D70",
    "info_type": "Fait",
    "content": "Récompensé par le prix Nobel de physique 2010 (Geim et Novoselov), le graphène est le premier matériau cristallin bidimensionnel (une seule couche atomique de carbone), inaugurant une classe entièrement nouvelle de matériaux 2D. (DOC-016, p. 1 (Scientific Background 2010) : « The first material in this new class is graphene, a single atomic layer of carbon. »)"
  },
  {
    "id": "X109",
    "excel_object_id": "OBJ51",
    "excel_doc_id": "D70",
    "info_type": "Chiffre",
    "content": "Le graphène combine une transparence optique et une conductivité électrique/thermique très élevées tout en étant nettement plus résistant que l'acier, très extensible, et siège d'un effet Hall quantique inhabituel et d'analogies avec l'effet tunnel de Klein. (DOC-016, p. 1 (Scientific Background 2010) : « It is a transparent conductor which is one atom thin... substantially stronger than steel, and it is very stretchable. »)"
  },
  {
    "id": "X110",
    "excel_object_id": "OBJ28",
    "excel_doc_id": "D71",
    "info_type": "Chiffre",
    "content": "En combinant les données des collisions proton-proton à 7 TeV (2011) et 8 TeV (2012), le détecteur ATLAS du LHC a mis en évidence un nouveau boson neutre de masse 126,0 ± 0,4 (stat) ± 0,4 (sys) GeV avec une signification de 5,9 écarts-types (probabilité de fluctuation 1,7 × 10^-9). (DOC-017, p. 1 (Abstract) : « Clear evidence for the production of a neutral boson with a measured mass of 126.0 ± 0.4 (stat) ± 0.4 (sys) GeV... significance of 5.9 standard deviations... 1.7 × 10−9. »)"
  },
  {
    "id": "X111",
    "excel_object_id": "OBJ28",
    "excel_doc_id": "D71",
    "info_type": "Fait",
    "content": "La détection repose principalement sur l'analyse des canaux de désintégration H -> ZZ* -> 4 leptons, H -> gamma-gamma et H -> WW* -> e nu mu nu dans un volume combiné de 10,6 fb^-1 de collisions recueillies au CERN. (DOC-017, p. 1 (Abstract) : « Individual searches in the channels H -> ZZ(*) -> 4l, H -> γγ and H -> WW(*) -> eνµν... 4.8 fb−1 at 7 TeV and 5.8 fb−1 at 8 TeV. »)"
  },
  {
    "id": "X112",
    "excel_object_id": "OBJ29",
    "excel_doc_id": "D72",
    "info_type": "Fait",
    "content": "Le 14 septembre 2015 à 09:50:45 UTC (publication PRL le 11 février 2016), les deux interféromètres LIGO ont détecté simultanément la première onde gravitationnelle directe, balayant de 35 à 250 Hz avec une déformation maximale de 1,0 × 10^-21. (DOC-018, p. 1 (Abstract) : « On September 14, 2015 at 09:50:45 UTC the two detectors of LIGO simultaneously observed a transient gravitational-wave signal... 35 to 250 Hz with a peak strain of 1.0 × 10−21. »)"
  },
  {
    "id": "X113",
    "excel_object_id": "OBJ29",
    "excel_doc_id": "D72",
    "info_type": "Chiffre",
    "content": "Le signal correspond à la fusion de deux trous noirs de 36 et 29 masses solaires situés à 410 Mpc formant un trou noir final de 62 masses solaires, avec l'équivalent de 3,0 masses solaires rayonnées en ondes gravitationnelles (rapport signal/bruit de 24, > 5,1 sigma). (DOC-018, p. 1 (Abstract) : « ...initial black hole masses are 36 and 29 M_sun, and the final black hole mass is 62 M_sun, with 3.0 M_sun c^2 radiated in gravitational waves... significance greater than 5.1σ. »)"
  },
  {
    "id": "X114",
    "excel_object_id": "OBJ52",
    "excel_doc_id": "D73",
    "info_type": "Fait",
    "content": "Le prix Nobel de physique 2022 honore Alain Aspect, John F. Clauser et Anton Zeilinger pour leurs expériences avec des photons intriqués ayant établi la violation expérimentale des inégalités de Bell et réfuté les théories à variables cachées locales. (DOC-019, p. 1 (Scientific Background 2022) : « ...for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science. »)"
  },
  {
    "id": "X115",
    "excel_object_id": "OBJ52",
    "excel_doc_id": "D73",
    "info_type": "Fait",
    "content": "En partant du débat historique Einstein-Podolsky-Rosen et de la notion d'intrication formulée par Schrödinger en 1935, ces travaux expérimentaux ont jeté les fondations de la téléportation quantique, de la cryptographie quantique et des ordinateurs quantiques. (DOC-019, p. 1–2 (Scientific Background 2022) : Transition du paradoxe EPR (1935) aux technologies modernes de l'information quantique.)"
  },
  {
    "id": "X116",
    "excel_object_id": "OBJ06",
    "excel_doc_id": "D74",
    "info_type": "Fait",
    "content": "John Hopfield a créé une structure de mémoire associative inspirée de la physique des matériaux magnétiques capable de stocker et reconstruire des motifs incomplets, tandis que Geoffrey Hinton a inventé la machine de Boltzmann capable de découvrir de façon autonome des propriétés dans les données. (DOC-020, p. 1 (Popular Science Background 2024) : « John Hopfield created a structure that can store and reconstruct information. Geoffrey Hinton invented a method that can independently discover properties in data... »)"
  },
  {
    "id": "X117",
    "excel_object_id": "OBJ06",
    "excel_doc_id": "D74",
    "info_type": "Impact",
    "content": "À la différence des logiciels traditionnels comparables à une recette figée, l'apprentissage automatique issu des réseaux de neurones artificiels permet aux ordinateurs d'imiter la mémoire et l'apprentissage, avec un essor explosif sur les quinze à vingt dernières années. (DOC-020, p. 1 (Popular Science Background 2024) : « The development of machine learning has exploded over the past fifteen to twenty years and utilises a structure called an artificial neural network. »)"
  },
  {
    "id": "X118",
    "excel_object_id": "OBJ53",
    "excel_doc_id": "D75",
    "info_type": "Fait",
    "content": "John Clarke, Michel H. Devoret et John M. Martinis ont démontré qu'un circuit électrique supraconducteur assez grand pour tenir dans la main peut manifester des phénomènes quantiques : effet tunnel à travers une barrière et absorption/émission d'énergie par quanta discrets. (DOC-021, p. 1 (Popular Science Background 2025) : « ...demonstrate that the bizarre properties of the quantum world can be made concrete in a system big enough to be held in the hand. »)"
  },
  {
    "id": "X119",
    "excel_object_id": "OBJ53",
    "excel_doc_id": "D75",
    "info_type": "Fait",
    "content": "Cette démonstration du comportement quantique macroscopique dans des jonctions supraconductrices constitue l'un des piliers expérimentaux qui sous-tendent le développement des qubits supraconducteurs actuels et des capteurs quantiques de demain. (DOC-021, p. 1–6 (Popular Science Background 2025) : Lien entre physique quantique macroscopique et circuits quantiques contemporains.)"
  },
  {
    "id": "X120",
    "excel_object_id": "OBJ54",
    "excel_doc_id": "D76",
    "info_type": "Impact",
    "content": "Adopté lors de la conférence Rio+20 (20–22 juin 2012), le texte « The Future We Want » (A/CONF.216/16) a posé l'architecture politique d'une économie verte orientée vers l'éradication de la pauvreté et lancé la définition des Objectifs de développement durable (ODD). (DOC-022, p. 1–5 (Report of the UN Conference on Sustainable Development, June 2012) : « Outcome document: The future we want. »)"
  },
  {
    "id": "X121",
    "excel_object_id": "OBJ54",
    "excel_doc_id": "D76",
    "info_type": "Fait",
    "content": "Le texte de 2012 lie indissociablement progrès social, croissance soutenable, protection des écosystèmes marins et terrestres et participation citoyenne comme socle de la gouvernance mondiale à long terme. (DOC-022 (A/CONF.216/16) : Cadre intégré des trois dimensions du développement durable (économique, sociale, environnementale).)"
  },
  {
    "id": "X122",
    "excel_object_id": "OBJ55",
    "excel_doc_id": "D77",
    "info_type": "Impact",
    "content": "Adopté par la Décision 1/CP.21 lors de la COP21 à Paris (30 nov.–13 déc. 2015), l'Accord de Paris s'inscrit dans la continuité du Programme 2030 (A/RES/70/1) et du Cadre de Sendai pour coordonner la réponse mondiale au changement climatique. (DOC-023, p. 2 (Décision 1/CP.21) : « Adoption de l'Accord de Paris... Saluant l'adoption de la résolution A/RES/70/1 intitulée Transformer notre monde : le Programme de développement durable à l'horizon 2030. »)"
  },
  {
    "id": "X123",
    "excel_object_id": "OBJ55",
    "excel_doc_id": "D77",
    "info_type": "Fait",
    "content": "L'Accord établit un mécanisme universel de contributions déterminées au niveau national (CDN) révisées à la hausse tous les cinq ans ainsi que la mobilisation financière et la tarification du carbone pour atteindre la neutralité carbone au cours du XXIe siècle. (DOC-023, p. 21–23 (Annexe Accord de Paris) : Cadre universel d'atténuation, d'adaptation et de transparence.)"
  },
  {
    "id": "X124",
    "excel_object_id": "OBJ56",
    "excel_doc_id": "D78",
    "info_type": "Chiffre",
    "content": "Le GIEC (AR6 SYR, 2023) établit que les activités humaines ont sans équivoque réchauffé le climat de 1,09 °C (environ 1,1 °C) sur 2011–2020 par rapport à 1850–1900 (+1,59 °C sur les terres, +0,88 °C sur les océans), au rythme le plus rapide depuis au moins 2000 ans. (DOC-024, p. 10 (SPM A.1 & A.1.1) : « Global surface temperature was 1.09 [0.95 to 1.20]°C higher in 2011–2020 than 1850–1900... increased faster since 1970 than in any other 50-year period over at least the last 2000 years. »)"
  },
  {
    "id": "X125",
    "excel_object_id": "OBJ56",
    "excel_doc_id": "D78",
    "info_type": "Impact",
    "content": "Environ la moitié de la population mondiale subit déjà une pénurie d'eau sévère au moins une partie de l'année, et le changement climatique freine la productivité agricole mondiale ainsi que l'atteinte des ODD (confiance élevée). (DOC-024, p. 12 (SPM A.2.4) : « Roughly half of the world's population currently experience severe water scarcity for at least part of the year... hindered efforts to meet Sustainable Development Goals. »)"
  },
  {
    "id": "X126",
    "excel_object_id": "OBJ57",
    "excel_doc_id": "D79",
    "info_type": "Chiffre",
    "content": "Selon le Rapport sur le développement humain 2025 du PNUD, le rebond de l'IDH mondial après la baisse de 2020–2021 s'essouffle : l'augmentation attendue pour 2024 figure parmi les plus faibles enregistrées en 35 ans, repoussant de plusieurs décennies l'atteinte d'un IDH très élevé à l'échelle mondiale. (DOC-025, p. 4 (Présentation FR) : « ...l'augmentation prévue devrait quant à elle être l'une des plus faibles enregistrées depuis le début des mesures il y a 35 ans... Aujourd'hui, on parle plutôt de plusieurs décennies. »)"
  },
  {
    "id": "X127",
    "excel_object_id": "OBJ57",
    "excel_doc_id": "D79",
    "info_type": "Fait",
    "content": "Pour orienter l'IA au service du développement humain, le PNUD recommande de bâtir une « économie de complémentarité » : augmenter les capacités des travailleurs plutôt que les remplacer, déployer l'IA dans des secteurs créateurs d'emplois et stimuler la recherche par la curiosité. (DOC-025, p. 10 (Présentation FR) : « ...générer des gains de productivité grâce à une augmentation de l'intelligence en tirant parti des complémentarités entre l'IA et les individus. »)"
  },
  {
    "id": "X128",
    "excel_object_id": "OBJ58",
    "excel_doc_id": "D80",
    "info_type": "Impact",
    "content": "Le Rapport sur le développement humain 2026 (« Thriving Together ») diagnostique une crise profonde des relations — entre êtres humains (records de conflits et de polarisation sociale) et entre les sociétés et la planète (climat, biodiversité, stress hydrique) — qui mine la confiance et l'action collective. (DOC-026, p. 15–16 (Overview) : « We are witnessing an epic breakdown in human relationships—among people and between people and nature... A global plague of polarization hamstrings societies' abilities to tackle shared challenges. »)"
  },
  {
    "id": "X129",
    "excel_object_id": "OBJ58",
    "excel_doc_id": "D80",
    "info_type": "Fait",
    "content": "Hors années de pandémie, la progression de l'Indice de développement humain atteint son rythme le plus lent : réparer et réimaginer les liens entre humains et avec la nature devient la tâche centrale du développement humain au XXIe siècle vers 2046. (DOC-026, p. iv & 16 (Foreword & Overview) : « Leaving aside the pandemic years, progress on the Human Development Index is at its slowest... Repairing and reimagining our relationships... is a central human development task of the 21st century. »)"
  },
  {
    "id": "X130",
    "excel_object_id": "OBJ59",
    "excel_doc_id": "D81",
    "info_type": "Fait",
    "content": "Dans Wii Sports, un mouvement du bras devient un geste de jeu. Le capteur logé dans la télécommande permet de jouer au tennis devant son téléviseur. (Commercialisation de la Wii, 2006)."
  },
  {
    "id": "X131",
    "excel_object_id": "OBJ59",
    "excel_doc_id": "D81",
    "info_type": "Anecdote",
    "content": "La manette de la Wii ressemble à une télécommande de télévision, même quand elle sert de raquette."
  },
  {
    "id": "X132",
    "excel_object_id": "OBJ24",
    "excel_doc_id": "D82",
    "info_type": "Fait",
    "content": "Sur le premier iPhone, les doigts servent à parcourir les contacts, choisir un morceau et naviguer sur le Web. Un même écran change de commandes selon ce que l’on veut faire. (Présentation publique, 2007)."
  },
  {
    "id": "X133",
    "excel_object_id": "OBJ24",
    "excel_doc_id": "D82",
    "info_type": "Anecdote",
    "content": "Lors de sa présentation, Apple décrit trois appareils en un, dont un iPod à écran large."
  },
  {
    "id": "X134",
    "excel_object_id": "OBJ60",
    "excel_doc_id": "D83",
    "info_type": "Fait",
    "content": "Falcon 1 devient la première fusée à propulsion liquide développée sur fonds privés à atteindre l’orbite terrestre. Ce prototype précède la beaucoup plus grande Falcon 9. (Première mise en orbite réussie, 2008)."
  },
  {
    "id": "X135",
    "excel_object_id": "OBJ60",
    "excel_doc_id": "D83",
    "info_type": "Anecdote",
    "content": "Son premier vol remonte à 2006. La première mise en orbite arrive deux ans plus tard."
  },
  {
    "id": "X136",
    "excel_object_id": "OBJ61",
    "excel_doc_id": "D84",
    "info_type": "Fait",
    "content": "Kepler mesure la lumière des étoiles. Quand une planète passe devant son étoile, une petite baisse de luminosité peut révéler sa présence. (Lancement du télescope, 2009)."
  },
  {
    "id": "X137",
    "excel_object_id": "OBJ61",
    "excel_doc_id": "D84",
    "info_type": "Anecdote",
    "content": "Dès ses six premières semaines de fonctionnement, Kepler a repéré cinq exoplanètes, annoncées en janvier 2010."
  },
  {
    "id": "X138",
    "excel_object_id": "OBJ62",
    "excel_doc_id": "D85",
    "info_type": "Fait",
    "content": "Avec Kinect, les mouvements du joueur pilotent des jeux sans manette tenue en main. Le corps devient l’interface entre le salon et l’écran. (Lancement commercial, 2010)."
  },
  {
    "id": "X139",
    "excel_object_id": "OBJ62",
    "excel_doc_id": "D85",
    "info_type": "Anecdote",
    "content": "Microsoft annonçait 17 jeux sans manette pour le mois du lancement."
  },
  {
    "id": "X140",
    "excel_object_id": "OBJ63",
    "excel_doc_id": "D86",
    "info_type": "Fait",
    "content": "Robonaut 2 est conçu pour manipuler du matériel aux côtés des astronautes. Son séjour dans la Station permet d’étudier comment un robot de forme humaine peut y travailler. (Envoi vers la Station spatiale internationale, 2011)."
  },
  {
    "id": "X141",
    "excel_object_id": "OBJ63",
    "excel_doc_id": "D86",
    "info_type": "Anecdote",
    "content": "Il est parti dans l’espace sous forme de torse. Ses deux jambes sont arrivées en 2014."
  },
  {
    "id": "X142",
    "excel_object_id": "OBJ64",
    "excel_doc_id": "D87",
    "info_type": "Fait",
    "content": "Le premier Raspberry Pi rassemble un ordinateur sur une petite carte vendue 35 dollars. On peut s’en servir pour apprendre à programmer et construire ses propres objets numériques. (Mise en vente, 2012)."
  },
  {
    "id": "X143",
    "excel_object_id": "OBJ64",
    "excel_doc_id": "D87",
    "info_type": "Anecdote",
    "content": "Il a été lancé le 29 février. Sa date anniversaire n’apparaît donc pas tous les ans sur le calendrier."
  },
  {
    "id": "X144",
    "excel_object_id": "OBJ65",
    "excel_doc_id": "D88",
    "info_type": "Fait",
    "content": "Ce stylo dépose un fil de plastique qui se rigidifie. En levant la main, on peut prolonger un trait dans l’espace et construire un dessin qui tient debout. (Campagne de financement participatif, 2013)."
  },
  {
    "id": "X145",
    "excel_object_id": "OBJ65",
    "excel_doc_id": "D88",
    "info_type": "Anecdote",
    "content": "L’idée est née d’un défaut d’impression. Après presque quatorze heures de travail, leur imprimante 3D avait oublié une ligne que les inventeurs voulaient réparer à la main."
  },
  {
    "id": "X146",
    "excel_object_id": "OBJ08",
    "excel_doc_id": "D89",
    "info_type": "Fait",
    "content": "Après sa séparation de Rosetta, Philae descend vers la comète 67P. Pour retrouver sa trajectoire, les scientifiques croisent mesures magnétiques, images et indices radio. (Atterrissage sur la comète 67P, 2014)."
  },
  {
    "id": "X147",
    "excel_object_id": "OBJ08",
    "excel_doc_id": "D89",
    "info_type": "Anecdote",
    "content": "En novembre 2014, le signal confirmant le contact a mis 28 minutes pour parvenir jusqu’à la Terre."
  },
  {
    "id": "X148",
    "excel_object_id": "OBJ66",
    "excel_doc_id": "D90",
    "info_type": "Fait",
    "content": "Une équipe au sol dessine une clé à cliquet dont un astronaute a besoin. Le plan numérique rejoint la Station spatiale, où une imprimante 3D fabrique l’outil. (Fabrication à bord de la Station, 2014)."
  },
  {
    "id": "X149",
    "excel_object_id": "OBJ66",
    "excel_doc_id": "D90",
    "info_type": "Anecdote",
    "content": "La clé a été dessinée en Californie et fabriquée en orbite sans attendre la prochaine fusée de ravitaillement."
  },
  {
    "id": "X150",
    "excel_object_id": "OBJ67",
    "excel_doc_id": "D91",
    "info_type": "Fait",
    "content": "Cette batterie domestique stocke de l’électricité pour la restituer plus tard. Avec des panneaux solaires, elle permet d’utiliser le soir une partie de l’énergie produite dans la journée. (Première installation, 2015)."
  },
  {
    "id": "X151",
    "excel_object_id": "OBJ67",
    "excel_doc_id": "D91",
    "info_type": "Anecdote",
    "content": "La première unité a été installée en mai 2015. Dix ans plus tard, Tesla annonçait l’installation de sa millionième Powerwall."
  },
  {
    "id": "X152",
    "excel_object_id": "OBJ02",
    "excel_doc_id": "D92",
    "info_type": "Fait",
    "content": "Sur un plateau de go, AlphaGo affronte le champion Lee Sedol. Le programme apprend à évaluer des positions et à choisir où poser une pierre. (Match contre Lee Sedol, 2016)."
  },
  {
    "id": "X153",
    "excel_object_id": "OBJ02",
    "excel_doc_id": "D92",
    "info_type": "Anecdote",
    "content": "Le 37ᵉ coup de la deuxième partie a tellement surpris les observateurs que DeepMind le désigne encore dix ans plus tard par son numéro."
  },
  {
    "id": "X154",
    "excel_object_id": "OBJ68",
    "excel_doc_id": "D93",
    "info_type": "Fait",
    "content": "Bertrand Piccard et André Borschberg se relaient aux commandes d’un avion électrique alimenté par l’énergie solaire. En juillet 2016, il revient à Abou Dhabi, d’où il était parti. (Achèvement du tour du monde par étapes, 2016)."
  },
  {
    "id": "X155",
    "excel_object_id": "OBJ68",
    "excel_doc_id": "D93",
    "info_type": "Anecdote",
    "content": "Le voyage s’est étalé sur 17 mois. Les deux pilotes se sont relayés au fil des étapes."
  },
  {
    "id": "X156",
    "excel_object_id": "OBJ69",
    "excel_doc_id": "D94",
    "info_type": "Fait",
    "content": "Inspiré de l’origami, ce prototype peut aplatir son corps pour explorer des passages étroits. Les ingénieurs l’imaginent en éclaireur d’un véhicule plus imposant. (Présentation des essais terrestres, 2017)."
  },
  {
    "id": "X157",
    "excel_object_id": "OBJ69",
    "excel_doc_id": "D94",
    "info_type": "Anecdote",
    "content": "L’équipe a testé ce candidat à l’exploration planétaire dans la neige du mont Erebus, en Antarctique."
  },
  {
    "id": "X158",
    "excel_object_id": "OBJ70",
    "excel_doc_id": "D95",
    "info_type": "Fait",
    "content": "Les deux sondes MarCO testent le voyage interplanétaire au format CubeSat. En octobre 2018, l’une d’elles photographie Mars pendant son approche. (Première image de Mars prise par un CubeSat, 2018)."
  },
  {
    "id": "X159",
    "excel_object_id": "OBJ70",
    "excel_doc_id": "D95",
    "info_type": "Anecdote",
    "content": "Chacune de ces sondes qui s’aventurent dans l’espace lointain a approximativement la taille d’une mallette."
  },
  {
    "id": "X160",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D96",
    "info_type": "Fait",
    "content": "L’image de M87* montre un anneau lumineux entourant une zone sombre. Pour distinguer cette ombre, les astronomes ont combiné les observations de radiotélescopes éloignés les uns des autres. (Publication de la première image de l’ombre d’un trou noir, 2019)."
  },
  {
    "id": "X161",
    "excel_object_id": "OBJ30",
    "excel_doc_id": "D96",
    "info_type": "Anecdote",
    "content": "Huit télescopes répartis sur le globe ont joué le rôle d’un seul instrument virtuel de la taille de la Terre."
  },
  {
    "id": "X162",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D97",
    "info_type": "Fait",
    "content": "Une protéine est une chaîne qui se replie dans l’espace. À partir de sa séquence, AlphaFold 2 propose une forme tridimensionnelle que les chercheurs peuvent comparer aux mesures expérimentales. (Résultats au concours scientifique CASP14, 2020)."
  },
  {
    "id": "X163",
    "excel_object_id": "OBJ04",
    "excel_doc_id": "D97",
    "info_type": "Anecdote",
    "content": "Au concours CASP, les équipes rendent leur prédiction avant de découvrir la structure de référence. L’épreuve fonctionne comme un examen à l’aveugle."
  },
  {
    "id": "X164",
    "excel_object_id": "OBJ11",
    "excel_doc_id": "D98",
    "info_type": "Fait",
    "content": "Le 19 avril, l’hélicoptère se soulève au-dessus de Mars, reste en vol stationnaire puis se repose. Ce vol autonome démontre qu’un engin à rotors peut voler dans l’atmosphère martienne. (Premier vol motorisé et contrôlé sur Mars, 2021)."
  },
  {
    "id": "X165",
    "excel_object_id": "OBJ11",
    "excel_doc_id": "D98",
    "info_type": "Anecdote",
    "content": "Le vol entier a duré 39,1 secondes. Pendant environ 30 secondes, Ingenuity est resté en vol stationnaire à trois mètres du sol."
  },
  {
    "id": "X166",
    "excel_object_id": "OBJ71",
    "excel_doc_id": "D99",
    "info_type": "Fait",
    "content": "À bord du rover Perseverance, MOXIE extrait de l’oxygène du dioxyde de carbone de l’atmosphère martienne. Ses seize essais ont produit 122 grammes d’oxygène au total. (Dernier essai sur Mars, 2023)."
  },
  {
    "id": "X167",
    "excel_object_id": "OBJ71",
    "excel_doc_id": "D99",
    "info_type": "Anecdote",
    "content": "D’après la NASA, toute sa production correspond à peu près à ce que respire un petit chien en dix heures."
  },
  {
    "id": "X168",
    "excel_object_id": "OBJ72",
    "excel_doc_id": "D100",
    "info_type": "Fait",
    "content": "Des chercheurs testent une couverture qui limite passivement les écarts de température d’un véhicule stationné. Elle agit sur les échanges de chaleur entre la voiture et son environnement. (Publication des essais du prototype, 2023)."
  },
  {
    "id": "X169",
    "excel_object_id": "OBJ72",
    "excel_doc_id": "D100",
    "info_type": "Anecdote",
    "content": "Pendant les essais rapportés, le véhicule couvert était plus frais de 8 °C par temps chaud et plus chaud de 6,8 °C la nuit que le véhicule témoin."
  },
  {
    "id": "X170",
    "excel_object_id": "OBJ73",
    "excel_doc_id": "D101",
    "info_type": "Fait",
    "content": "Le corps de cette torche est en acier recyclé. Son relief inférieur évoque les mouvements de l’eau, tandis que sa forme symétrique traduit le thème de l’égalité choisi par le designer. (Utilisation lors du relais olympique, 2024)."
  },
  {
    "id": "X171",
    "excel_object_id": "OBJ73",
    "excel_doc_id": "D101",
    "info_type": "Anecdote",
    "content": "Les petites vagues visibles sur sa moitié inférieure sont en métal. L’exemplaire du Musée national du Sport mesure 76 centimètres."
  },
  {
    "id": "X172",
    "excel_object_id": "OBJ74",
    "excel_doc_id": "D102",
    "info_type": "Fait",
    "content": "Au Chili, l’observatoire Rubin photographie de vastes portions du ciel. Comparer les images permet de repérer des objets en mouvement au milieu des étoiles. (Diffusion des premières images, 2025)."
  },
  {
    "id": "X173",
    "excel_object_id": "OBJ74",
    "excel_doc_id": "D102",
    "info_type": "Anecdote",
    "content": "En un peu plus de dix heures d’observations de test, l’équipe a découvert 2 104 astéroïdes jusque-là inconnus."
  },
  {
    "id": "X174",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D103",
    "info_type": "Fait",
    "content": "La capsule Orion ramène sur Terre les quatre membres d’Artemis II après un voyage autour de la Lune. Le 10 avril 2026, elle termine son trajet en amerrissant dans le Pacifique. (Retour du premier vol habité d’Orion autour de la Lune, 2026)."
  },
  {
    "id": "X175",
    "excel_object_id": "OBJ14",
    "excel_doc_id": "D103",
    "info_type": "Anecdote",
    "content": "Après avoir contourné la Lune, les astronautes ont achevé leur voyage au large de la Californie, dans une capsule récupérée en mer."
  },
  {
    "id": "X176",
    "excel_object_id": "OBJ75",
    "excel_doc_id": "D104",
    "info_type": "Fait",
    "content": "Le 18 avril 2028, l'INSERM, l'Université de Tokyo et l'hôpital Necker valident BabySense, un décodeur universel des pleurs de nourrissons."
  },
  {
    "id": "X177",
    "excel_object_id": "OBJ75",
    "excel_doc_id": "D104",
    "info_type": "Chiffre",
    "content": "Selon l'article D104 (The Lancet Digital Health), BabySense atteint 97,2 % de précision sur 4 800 nourrissons dans 32 pays en 1,5 seconde."
  },
  {
    "id": "X178",
    "excel_object_id": "OBJ75",
    "excel_doc_id": "D104",
    "info_type": "Protocole",
    "content": "Le modèle D104 s'appuie sur 1,8 million de séquences audio corrélées aux paramètres médicaux en maternité et fonctionne hors ligne."
  },
  {
    "id": "X179",
    "excel_object_id": "OBJ76",
    "excel_doc_id": "D105",
    "info_type": "Fait",
    "content": "Le 9 novembre 2031, l'ETH Zürich, SNCF Réseau et l'Université Gustave Eiffel mettent en service InfraPulse, un système détectant les microfissures urbaines via la fibre optique."
  },
  {
    "id": "X180",
    "excel_object_id": "OBJ76",
    "excel_doc_id": "D105",
    "info_type": "Chiffre",
    "content": "Selon l'article D105 (Nature Communications), InfraPulse repère des fissures dès 0,08 mm avec 94 jours d'avance et localise les fuites à 1,1 mètre près sur 14 200 km."
  },
  {
    "id": "X181",
    "excel_object_id": "OBJ76",
    "excel_doc_id": "D105",
    "info_type": "Protocole",
    "content": "La méthode D105 analyse la rétrodiffusion laser dans les câbles télécoms existants sans ajouter de capteurs sur les ouvrages."
  },
  {
    "id": "X182",
    "excel_object_id": "OBJ77",
    "excel_doc_id": "D106",
    "info_type": "Fait",
    "content": "Le 22 juin 2035, le Projet CETI, le CNRS et Woods Hole dévoilent ZooVox, un traducteur bidirectionnel entre humains et mammifères (baleines, dauphins, éléphants)."
  },
  {
    "id": "X183",
    "excel_object_id": "OBJ77",
    "excel_doc_id": "D106",
    "info_type": "Chiffre",
    "content": "Selon l'article D106 (Nature), ZooVox identifie 412 unités lexicales animales, obtient 92,8 % de réponses cohérentes en nature et réduit de 88,4 % les collisions navires-cétacés."
  },
  {
    "id": "X184",
    "excel_object_id": "OBJ77",
    "excel_doc_id": "D106",
    "info_type": "Protocole",
    "content": "L'étude D106 relie 9,6 milliards de séquences acoustiques aux vidéos de drones comportementaux par apprentissage auto-supervisé."
  },
  {
    "id": "X185",
    "excel_object_id": "OBJ78",
    "excel_doc_id": "D107",
    "info_type": "Fait",
    "content": "Le 3 février 2040, l'INRIA, l'Institut Pasteur et Harvard Medical School déploient BioTwin, un jumeau numérique humain testant 10 000 molécules en 4 minutes avant prescription."
  },
  {
    "id": "X186",
    "excel_object_id": "OBJ78",
    "excel_doc_id": "D107",
    "info_type": "Chiffre",
    "content": "Selon l'article D107 (Nature Medicine), BioTwin porte le succès du premier traitement de 52,4 % à 94,6 % et réduit de 91,2 % les effets indésirables graves sur 6 200 patients."
  },
  {
    "id": "X187",
    "excel_object_id": "OBJ78",
    "excel_doc_id": "D107",
    "info_type": "Protocole",
    "content": "Le système D107 fusionne le profil protéomique sanguin et l'imagerie d'organes dans un simulateur cellulaire exécuté en 235 secondes."
  },
  {
    "id": "X188",
    "excel_object_id": "OBJ79",
    "excel_doc_id": "D108",
    "info_type": "Fait",
    "content": "Le 14 octobre 2045, le CERN, le CNRS et DeepMind Science annoncent qu'Euler-Zero a découvert seul une équation reliant gravité et physique quantique."
  },
  {
    "id": "X189",
    "excel_object_id": "OBJ79",
    "excel_doc_id": "D108",
    "info_type": "Chiffre",
    "content": "Selon l'article D108 (Physical Review Letters), l'équation d'Euler-Zero ne compte que 7 symboles et est vérifiée expérimentalement à 8,4 σ dans trois laboratoires."
  },
  {
    "id": "X190",
    "excel_object_id": "OBJ79",
    "excel_doc_id": "D108",
    "info_type": "Protocole",
    "content": "Le système D108 associe démonstration formelle et recherche symbolique sur 4,8 pétaoctets de données issues du LHC, de LIGO et d'horloges atomiques."
  },
  {
    "id": "X191",
    "excel_object_id": "OBJ80",
    "excel_doc_id": "D109",
    "info_type": "Fait",
    "content": "Le 12 juillet 2029, l'ESA, la NASA et le Centre Spatial de Liège impriment en 3D les premiers abris lunaires Lunabrick en faisant fondre le régolithe avec des loupes solaires."
  },
  {
    "id": "X192",
    "excel_object_id": "OBJ80",
    "excel_doc_id": "D109",
    "info_type": "Chiffre",
    "content": "Selon l'article D109 (Acta Astronautica), Lunabrick économise 97,3 % de masse lancée depuis la Terre, atteint 138 MPa de résistance et bloque 95,8 % des radiations."
  },
  {
    "id": "X193",
    "excel_object_id": "OBJ80",
    "excel_doc_id": "D109",
    "info_type": "Protocole",
    "content": "La mission D109 utilise 12 robots autonomes équipés de lentilles de Fresnel de 1,6 m vitrifiant le sol lunaire à 1 350 °C."
  },
  {
    "id": "X194",
    "excel_object_id": "OBJ81",
    "excel_doc_id": "D110",
    "info_type": "Fait",
    "content": "Le 4 mars 2033, l'ESA, Astroscale et ArianeGroup valident AstroSweep, un satellite qui capture 40 débris spatiaux et transforme leur aluminium en carburant en orbite."
  },
  {
    "id": "X195",
    "excel_object_id": "OBJ81",
    "excel_doc_id": "D110",
    "info_type": "Chiffre",
    "content": "Selon l'article D110 (Journal of Spacecraft and Rockets), AstroSweep recycle 14,6 tonnes de débris avec un rendement de 89,2 % et ravitaille 11 satellites."
  },
  {
    "id": "X196",
    "excel_object_id": "OBJ81",
    "excel_doc_id": "D110",
    "info_type": "Protocole",
    "content": "La mission D110 utilise un filet électrodynamique souple, une découpe laser solaire et un propulseur ionique alimenté à l'aluminium recyclé."
  },
  {
    "id": "X197",
    "excel_object_id": "OBJ82",
    "excel_doc_id": "D111",
    "info_type": "Fait",
    "content": "Le 19 septembre 2036, trois astronautes de la NASA, de l'ESA et de la JAXA achèvent un séjour de 400 jours à bord de la station-dirigeable AeroVenus à 55 km d'altitude."
  },
  {
    "id": "X198",
    "excel_object_id": "OBJ82",
    "excel_doc_id": "D111",
    "info_type": "Chiffre",
    "content": "Selon l'article D111 (Planetary and Space Science), AeroVenus évolue à 24 °C et 0,92 bar et produit 98,5 % de son eau et de son oxygène sur place."
  },
  {
    "id": "X199",
    "excel_object_id": "OBJ82",
    "excel_doc_id": "D111",
    "info_type": "Protocole",
    "content": "La station D111 utilise son propre volume d'air respirable comme gaz porteur dans l'atmosphère dense de CO₂ de Vénus."
  },
  {
    "id": "X200",
    "excel_object_id": "OBJ83",
    "excel_doc_id": "D112",
    "info_type": "Fait",
    "content": "Le 28 novembre 2040, le sous-marin Europa-Dive (NASA/ESA/Woods Hole) perce 15,2 km de glace sur Europe et filme des micro-organismes vivants autour de sources hydrothermales."
  },
  {
    "id": "X201",
    "excel_object_id": "OBJ83",
    "excel_doc_id": "D112",
    "info_type": "Chiffre",
    "content": "Selon l'article D112 (Nature Astronomy), l'océan d'Europe abrite 5,1 millions de cellules par millilitre avec une pureté chirale de 99,1 % et un code génétique distinct de l'ADN."
  },
  {
    "id": "X202",
    "excel_object_id": "OBJ83",
    "excel_doc_id": "D112",
    "info_type": "Protocole",
    "content": "La sonde D112 utilise un forage thermique en boucle fermée et un robot-calmar équipé d'un microscope holographique 3D."
  },
  {
    "id": "X203",
    "excel_object_id": "OBJ84",
    "excel_doc_id": "D113",
    "info_type": "Fait",
    "content": "Le 16 mai 2045, la sonde-voile StarSail-1 (ESO / NASA / CNRS / Starshot) atteint 15 % de la vitesse de la lumière et photographie en détail l'exoplanète Proxima Centauri b."
  },
  {
    "id": "X204",
    "excel_object_id": "OBJ84",
    "excel_doc_id": "D113",
    "info_type": "Chiffre",
    "content": "Selon l'article D113 (Science), StarSail-1 file à 45 000 km/s, pèse 20 grammes et obtient une résolution de 1,8 km/pixel révélant eau liquide et oxygène."
  },
  {
    "id": "X205",
    "excel_object_id": "OBJ84",
    "excel_doc_id": "D113",
    "info_type": "Protocole",
    "content": "La sonde D113 est propulsée depuis la Lune par un réseau laser de 50 GW puis utilise sa voile comme antenne optique pour transmettre les images."
  },
  {
    "id": "X206",
    "excel_object_id": "OBJ85",
    "excel_doc_id": "D114",
    "info_type": "Fait",
    "content": "Le 7 mai 2028, l'Université de Kyoto, Toregem BioPharma et l'Inserm valident Dentis-Regen, un gel qui fait repousser de vraies dents humaines en 9 semaines."
  },
  {
    "id": "X207",
    "excel_object_id": "OBJ85",
    "excel_doc_id": "D114",
    "info_type": "Chiffre",
    "content": "Selon l'article D114 (The Lancet), Dentis-Regen réussit chez 97,2 % des 360 patients traités sans chirurgie ni complication."
  },
  {
    "id": "X208",
    "excel_object_id": "OBJ85",
    "excel_doc_id": "D114",
    "info_type": "Protocole",
    "content": "Le gel D114 bloque localement la protéine USAG-1 pour réveiller les bourgeons dentaires dormants de la mâchoire."
  },
  {
    "id": "X209",
    "excel_object_id": "OBJ86",
    "excel_doc_id": "D115",
    "info_type": "Fait",
    "content": "Le 15 octobre 2031, le CNRS, Carbios et l'Inserm valident CleanZyme, un complexe d'enzymes qui digère les microplastiques dans l'eau potable et l'organisme humain."
  },
  {
    "id": "X210",
    "excel_object_id": "OBJ86",
    "excel_doc_id": "D115",
    "info_type": "Chiffre",
    "content": "Selon l'article D115 (Nature Biotechnology), CleanZyme décompose 99,4 % des six plastiques majeurs en 2,8 heures et élimine 96,1 % des microplastiques sanguins."
  },
  {
    "id": "X211",
    "excel_object_id": "OBJ86",
    "excel_doc_id": "D115",
    "info_type": "Protocole",
    "content": "Les enzymes D115 ont été conçues par IA pour fonctionner à 37 °C sans toxicité ni résidu chimique."
  },
  {
    "id": "X212",
    "excel_object_id": "OBJ87",
    "excel_doc_id": "D116",
    "info_type": "Fait",
    "content": "Le 23 mars 2035, l'Université de Tel-Aviv, l'AP-HP et l'EPFL réalisent la greffe de cœurs humains vivants CardioPrint imprimés en 3D à partir de cellules de peau."
  },
  {
    "id": "X213",
    "excel_object_id": "OBJ87",
    "excel_doc_id": "D116",
    "info_type": "Chiffre",
    "content": "Selon l'article D116 (New England Journal of Medicine), CardioPrint affiche 97,9 % de survie à 12 mois et 0 % de rejet sans traitement immunosuppresseur sur 48 patients."
  },
  {
    "id": "X214",
    "excel_object_id": "OBJ87",
    "excel_doc_id": "D116",
    "info_type": "Protocole",
    "content": "La bio-impression D116 dure moins de 6 heures et utilise les cellules reprogrammées du patient même pour former le muscle et les vaisseaux."
  },
  {
    "id": "X215",
    "excel_object_id": "OBJ88",
    "excel_doc_id": "D117",
    "info_type": "Fait",
    "content": "Le 11 septembre 2039, l'Institut Pasteur, le NIH et BioNTech valident PanVax, un vaccin nasal universel protégeant contre toutes les grippes et coronavirus."
  },
  {
    "id": "X216",
    "excel_object_id": "OBJ88",
    "excel_doc_id": "D117",
    "info_type": "Chiffre",
    "content": "Selon l'article D117 (Nature), PanVax assure 99,4 % de protection contre les formes graves et bloque 91,5 % de la transmission sur 28 000 volontaires."
  },
  {
    "id": "X217",
    "excel_object_id": "OBJ88",
    "excel_doc_id": "D117",
    "info_type": "Protocole",
    "content": "Le spray D117 cible 16 régions virales internes qui ne mutent jamais grâce à une nanoparticule à ARN messager."
  },
  {
    "id": "X218",
    "excel_object_id": "OBJ89",
    "excel_doc_id": "D118",
    "info_type": "Fait",
    "content": "Le 2 février 2044, le MIT, l'INRAE et la Ville de Paris inaugurent LumiTree, des arbres urbains bioluminescents éclairant les rues la nuit sans électricité."
  },
  {
    "id": "X219",
    "excel_object_id": "OBJ89",
    "excel_doc_id": "D118",
    "info_type": "Chiffre",
    "content": "Selon l'article D118 (Nature Plants), les arbres LumiTree fournissent 18,4 lux pendant 11,2 heures par nuit et réduisent de 76,4 % la consommation électrique d'éclairage."
  },
  {
    "id": "X220",
    "excel_object_id": "OBJ89",
    "excel_doc_id": "D118",
    "info_type": "Protocole",
    "content": "La biotechnologie D118 couple le cycle de la luciférine à l'énergie solaire stockée dans les feuilles le jour, avec un spectre doux à 565 nm."
  },
  {
    "id": "X221",
    "excel_object_id": "OBJ90",
    "excel_doc_id": "D119",
    "info_type": "Fait",
    "content": "Le 19 avril 2028, l'Université d'Oxford, le CEA-INES et le Helmholtz-Zentrum Berlin lancent HelioPaint, une peinture solaire liquide applicable au rouleau."
  },
  {
    "id": "X222",
    "excel_object_id": "OBJ90",
    "excel_doc_id": "D119",
    "info_type": "Chiffre",
    "content": "Selon l'article D119 (Nature Energy), HelioPaint produit 198 W/m² (rendement 21,6 %) pour 14 €/m² et garde 94,1 % de puissance après 25 ans équivalents."
  },
  {
    "id": "X223",
    "excel_object_id": "OBJ90",
    "excel_doc_id": "D119",
    "info_type": "Protocole",
    "content": "L'encre D119 sans plomb s'auto-assemble en trois couches actives de 2 micromètres lors du séchage à l'air."
  },
  {
    "id": "X224",
    "excel_object_id": "OBJ91",
    "excel_doc_id": "D120",
    "info_type": "Fait",
    "content": "Le 30 août 2032, Stanford, Saint-Gobain et le CNRS lancent ThermoGlass, des vitres transparentes qui produisent de l'électricité le jour et la nuit."
  },
  {
    "id": "X225",
    "excel_object_id": "OBJ91",
    "excel_doc_id": "D120",
    "info_type": "Chiffre",
    "content": "Selon l'article D120 (Nature Photonics), ThermoGlass conserve 86,2 % de transparence et génère 115 W/m² le jour et 38,5 W/m² la nuit."
  },
  {
    "id": "X226",
    "excel_object_id": "OBJ91",
    "excel_doc_id": "D120",
    "info_type": "Protocole",
    "content": "Le vitrage D120 exploite le refroidissement radiatif infrarouge vers l'espace froid pour produire du courant après le coucher du soleil."
  },
  {
    "id": "X227",
    "excel_object_id": "OBJ92",
    "excel_doc_id": "D121",
    "info_type": "Fait",
    "content": "Le 14 janvier 2036, le réacteur de fusion compact Spark-22T (MIT / CFS / CEA-IRFM) est raccordé au réseau et alimente 300 000 foyers."
  },
  {
    "id": "X228",
    "excel_object_id": "OBJ92",
    "excel_doc_id": "D121",
    "info_type": "Chiffre",
    "content": "Selon l'article D121 (Physical Review Letters), Spark-22T atteint un champ de 24,2 Teslas, un gain Q = 19,4 et injecte 420 MWe nets en continu."
  },
  {
    "id": "X229",
    "excel_object_id": "OBJ92",
    "excel_doc_id": "D121",
    "info_type": "Protocole",
    "content": "La centrale compacte D121 utilise des bobines supraconductrices REBCO à 20 K et du sel fondu assurant un taux de régénération du tritium de 1,16."
  },
  {
    "id": "X230",
    "excel_object_id": "OBJ93",
    "excel_doc_id": "D122",
    "info_type": "Fait",
    "content": "Le 8 juillet 2040, l'Université Gustave Eiffel, Chalmers et Vinci Autoroutes ouvrent 2 500 km de routes VoltRoad rechargeant les véhicules électriques en roulant."
  },
  {
    "id": "X231",
    "excel_object_id": "OBJ93",
    "excel_doc_id": "D122",
    "info_type": "Chiffre",
    "content": "Selon l'article D122 (IEEE), VoltRoad transfère jusqu'à 180 kW à 130 km/h avec un rendement de 96,4 % et réduit de 76 % le poids des batteries."
  },
  {
    "id": "X232",
    "excel_object_id": "OBJ93",
    "excel_doc_id": "D122",
    "info_type": "Protocole",
    "content": "La chaussée D122 active uniquement les bobines de cuivre recyclé situées sous le véhicule en moins d'une milliseconde."
  },
  {
    "id": "X233",
    "excel_object_id": "OBJ94",
    "excel_doc_id": "D123",
    "info_type": "Fait",
    "content": "Le 21 novembre 2044, l'ESA, la JAXA et Caltech mettent en service SunBeam-Orb, la première centrale solaire orbitale délivrant 1,04 GW d'électricité propre en continu au sol."
  },
  {
    "id": "X234",
    "excel_object_id": "OBJ94",
    "excel_doc_id": "D123",
    "info_type": "Chiffre",
    "content": "Selon l'article D123 (Nature Energy), SunBeam-Orb fonctionne 99,4 % du temps avec un faisceau micro-ondes doux de 210 W/m² et un coût de 34 €/MWh."
  },
  {
    "id": "X235",
    "excel_object_id": "OBJ94",
    "excel_doc_id": "D123",
    "info_type": "Protocole",
    "content": "La centrale D123 est assemblée par robots en orbite géostationnaire et verrouillée par faisceau pilote sur une antenne agricole au sol."
  },
  {
    "id": "X236",
    "excel_object_id": "OBJ95",
    "excel_doc_id": "D124",
    "info_type": "Fait",
    "content": "Le 16 septembre 2028, l'Université de Tokyo, le CNRS et EssilorLuxottica lancent AirTouch, des lunettes de 35,4 g à hologrammes tactiles par ultrasons."
  },
  {
    "id": "X237",
    "excel_object_id": "OBJ95",
    "excel_doc_id": "D124",
    "info_type": "Chiffre",
    "content": "Selon l'article D124 (Nature Electronics), AirTouch offre une précision tactile dans l'air de 1,1 mm, permet de taper 71 mots/min et tient 17 heures sur batterie."
  },
  {
    "id": "X238",
    "excel_object_id": "OBJ95",
    "excel_doc_id": "D124",
    "info_type": "Protocole",
    "content": "Les lunettes D124 combinent des verres à métasurfaces optiques de 1,8 mm et 64 transducteurs ultrasonores à 40 kHz."
  },
  {
    "id": "X239",
    "excel_object_id": "OBJ96",
    "excel_doc_id": "D125",
    "info_type": "Fait",
    "content": "Le 3 mai 2032, le réseau CNRS-RS2E, Chalmers et CATL lancent SaltCharge, une batterie au sodium extrait du sel de mer rechargeable en 45 secondes."
  },
  {
    "id": "X240",
    "excel_object_id": "OBJ96",
    "excel_doc_id": "D125",
    "info_type": "Chiffre",
    "content": "Selon l'article D125 (Nature Energy), SaltCharge se recharge à 100 % en 45 secondes, conserve 95,2 % de capacité après 25 000 cycles et contient 0 % de lithium."
  },
  {
    "id": "X241",
    "excel_object_id": "OBJ96",
    "excel_doc_id": "D125",
    "info_type": "Protocole",
    "content": "La cellule D125 associe un aérogel de carbone végétal et un électrolyte céramique solide NASICON ininflammable."
  },
  {
    "id": "X242",
    "excel_object_id": "OBJ97",
    "excel_doc_id": "D126",
    "info_type": "Fait",
    "content": "Le 27 octobre 2035, l'ETH Zürich, Harvard et la BnF inaugurent DNA-Vault, une capsule d'ADN synthétique stockant tout Internet dans un dé à coudre pendant 10 000 ans."
  },
  {
    "id": "X243",
    "excel_object_id": "OBJ97",
    "excel_doc_id": "D126",
    "info_type": "Chiffre",
    "content": "Selon l'article D126 (Nature Biotechnology), DNA-Vault stocke 215 pétaoctets par gramme à 1,4 Go/s sans aucune consommation électrique."
  },
  {
    "id": "X244",
    "excel_object_id": "OBJ97",
    "excel_doc_id": "D126",
    "info_type": "Protocole",
    "content": "Le système D126 utilise 10 millions de micro-puits enzymatiques et une encapsulation dans des nanoparticules de verre de silice."
  },
  {
    "id": "X245",
    "excel_object_id": "OBJ98",
    "excel_doc_id": "D127",
    "info_type": "Fait",
    "content": "Le 11 avril 2039, l'Université de Tokyo, le CNRS et Fraunhofer dévoilent HealPhone, un appareil dont l'écran et les circuits cicatrisent seuls en 10 minutes."
  },
  {
    "id": "X246",
    "excel_object_id": "OBJ98",
    "excel_doc_id": "D127",
    "info_type": "Chiffre",
    "content": "Selon l'article D127 (Nature Materials), HealPhone récupère 99,6 % de sa conductivité après fissure et permet de recycler 99,2 % de ses composants dans l'eau à 65 °C."
  },
  {
    "id": "X247",
    "excel_object_id": "OBJ98",
    "excel_doc_id": "D127",
    "info_type": "Protocole",
    "content": "La conception D127 associe un verre supramoléculaire à liaisons hydrogène réversibles et des pistes en alliage métallique liquide."
  },
  {
    "id": "X248",
    "excel_object_id": "OBJ99",
    "excel_doc_id": "D128",
    "info_type": "Fait",
    "content": "Le 19 décembre 2043, la TU Delft, le CNRS et l'ESA mettent en service Q-Net, un réseau mondial inviolable par photons intriqués reliant 140 métropoles."
  },
  {
    "id": "X249",
    "excel_object_id": "OBJ99",
    "excel_doc_id": "D128",
    "info_type": "Chiffre",
    "content": "Selon l'article D128 (Nature), Q-Net atteint un débit de 120 Mbit/s avec une fidélité d'intrication de 98,7 % et détecte 100 % des tentatives d'espionnage."
  },
  {
    "id": "X250",
    "excel_object_id": "OBJ99",
    "excel_doc_id": "D128",
    "info_type": "Protocole",
    "content": "Le réseau D128 combine des répéteurs quantiques terrestres tous les 150 km et 24 satellites relais optiques."
  },
  {
    "id": "X251",
    "excel_object_id": "OBJ100",
    "excel_doc_id": "D129",
    "info_type": "Fait",
    "content": "Le 11 février 2029, l'ESO, la NASA et le CNRS-IPAG publient ExoMap-1, la première carte en couleurs des océans et continents d'une exoplanète située à 18 années-lumière."
  },
  {
    "id": "X252",
    "excel_object_id": "OBJ100",
    "excel_doc_id": "D129",
    "info_type": "Chiffre",
    "content": "Selon l'article D129 (Astronomy & Astrophysics), ExoMap-1 atteint une résolution de 180 km/pixel et révèle 68,4 % d'océans liquides sur Gliese 1002 b."
  },
  {
    "id": "X253",
    "excel_object_id": "OBJ100",
    "excel_doc_id": "D129",
    "info_type": "Protocole",
    "content": "La technique D129 synchronise 12 télescopes spatiaux sur 1 200 m pour éteindre la lumière de l'étoile d'un facteur 10 milliards."
  },
  {
    "id": "X254",
    "excel_object_id": "OBJ101",
    "excel_doc_id": "D130",
    "info_type": "Fait",
    "content": "Le 24 août 2033, les trois satellites LISA (ESA/NASA/CNRS) détectent directement les ondes gravitationnelles émises une fraction de seconde après le Big Bang."
  },
  {
    "id": "X255",
    "excel_object_id": "OBJ101",
    "excel_doc_id": "D130",
    "info_type": "Chiffre",
    "content": "Selon l'article D130 (Physical Review Letters), LISA mesure ce signal primordial à 7,4 σ sur des bras laser de 2,5 millions de km, remontant à 10⁻³² seconde après le Big Bang."
  },
  {
    "id": "X256",
    "excel_object_id": "OBJ101",
    "excel_doc_id": "D130",
    "info_type": "Protocole",
    "content": "La mission D130 utilise des masses or-platine en chute libre pure reliées par lasers infrarouges au picomètre près."
  },
  {
    "id": "X257",
    "excel_object_id": "OBJ102",
    "excel_doc_id": "D131",
    "info_type": "Fait",
    "content": "Le 5 juin 2037, le Max-Planck, l'Institut Néel (Grenoble) et l'Université de Tokyo synthétisent Lu₂C₃B₂, le premier supraconducteur à température ambiante et pression ordinaire."
  },
  {
    "id": "X258",
    "excel_object_id": "OBJ102",
    "excel_doc_id": "D131",
    "info_type": "Chiffre",
    "content": "Selon l'article D131 (Nature), Lu₂C₃B₂ reste supraconducteur jusqu'à +31 °C (304 K) sous 1 atmosphère avec une résistivité inférieure à 10⁻¹⁸ Ω·m."
  },
  {
    "id": "X259",
    "excel_object_id": "OBJ102",
    "excel_doc_id": "D131",
    "info_type": "Protocole",
    "content": "La découverte D131 a été reproduite sur 45 échantillons indépendants avec mesure complète de l'effet Meissner."
  },
  {
    "id": "X260",
    "excel_object_id": "OBJ103",
    "excel_doc_id": "D132",
    "info_type": "Fait",
    "content": "Le 17 janvier 2041, le CERN, l'INFN et le CNRS détectent directement sous les Alpes les particules de matière noire grâce à l'expérience DarkAxion."
  },
  {
    "id": "X261",
    "excel_object_id": "OBJ103",
    "excel_doc_id": "D132",
    "info_type": "Chiffre",
    "content": "Selon l'article D132 (Physical Review Letters), DarkAxion mesure un axion de 42,6 µeV à 8,9 σ simultanément à Modane et au Gran Sasso."
  },
  {
    "id": "X262",
    "excel_object_id": "OBJ103",
    "excel_doc_id": "D132",
    "info_type": "Protocole",
    "content": "Les deux détecteurs souterrains D132 convertissent les axions galactiques en photons micro-ondes dans un champ magnétique de 22 Teslas à 12 millikelvins."
  },
  {
    "id": "X263",
    "excel_object_id": "OBJ104",
    "excel_doc_id": "D133",
    "info_type": "Fait",
    "content": "Le 30 septembre 2045, le PTB, le CNRS-SYRTE et le JILA mettent en service ThoriumClock, une horloge nucléaire qui détecte les séismes jours à l'avance par gravité."
  },
  {
    "id": "X264",
    "excel_object_id": "OBJ104",
    "excel_doc_id": "D133",
    "info_type": "Chiffre",
    "content": "Selon l'article D133 (Nature Physics), ThoriumClock atteint une précision de 1,1 × 10⁻²¹, détecte un dénivelé de 0,1 mm et anticipe les séismes de 4 à 9 jours."
  },
  {
    "id": "X265",
    "excel_object_id": "OBJ104",
    "excel_doc_id": "D133",
    "info_type": "Protocole",
    "content": "L'horloge D133 mesure la transition nucléaire du Thorium-229 dans un cristal de fluorure de calcium relié par fibre optique."
  },
  {
    "id": "X266",
    "excel_object_id": "OBJ105",
    "excel_doc_id": "D134",
    "info_type": "Fait",
    "content": "Le 14 mai 2029, le PNUE, le CNES et la Grande Muraille Verte achèvent le reboisement de 140 000 km² au Sahel grâce à 60 dirigeables solaires AeroFarm-Sky."
  },
  {
    "id": "X267",
    "excel_object_id": "OBJ105",
    "excel_doc_id": "D134",
    "info_type": "Chiffre",
    "content": "Selon l'article D134 (Nature Sustainability), AeroFarm-Sky a planté 1,8 milliard d'arbres avec 85,2 % de survie à 24 mois et abaissé la température au sol de 2,8 °C."
  },
  {
    "id": "X268",
    "excel_object_id": "OBJ105",
    "excel_doc_id": "D134",
    "info_type": "Protocole",
    "content": "Les dirigeables D134 condensent l'humidité des nuages pour fabriquer des capsules d'hydrogel nutritif larguées par guidage lidar."
  },
  {
    "id": "X269",
    "excel_object_id": "OBJ106",
    "excel_doc_id": "D135",
    "info_type": "Fait",
    "content": "Le 20 septembre 2033, l'Université de Wageningen, l'UNESCO et le CNRS mettent en service 85 fermes flottantes AquaDome produisant eau douce et légumes en mer."
  },
  {
    "id": "X270",
    "excel_object_id": "OBJ106",
    "excel_doc_id": "D135",
    "info_type": "Chiffre",
    "content": "Selon l'article D135 (Nature Food), chaque ferme AquaDome atteint 247 tonnes/ha/an sans pesticides ni eau douce terrestre et produit de l'eau potable excédentaire."
  },
  {
    "id": "X271",
    "excel_object_id": "OBJ106",
    "excel_doc_id": "D135",
    "info_type": "Protocole",
    "content": "Les serres flottantes D135 fonctionnent en circuit fermé grâce à un distillateur solaire et à l'énergie des vagues."
  },
  {
    "id": "X272",
    "excel_object_id": "OBJ107",
    "excel_doc_id": "D136",
    "info_type": "Fait",
    "content": "Le 8 mars 2037, Harvard, l'ETH Zürich et le CEA-List présentent SoftWalk, un exosquelette textile souple de 910 g porté invisiblement sous les vêtements."
  },
  {
    "id": "X273",
    "excel_object_id": "OBJ107",
    "excel_doc_id": "D136",
    "info_type": "Chiffre",
    "content": "Selon l'article D136 (Science Robotics), SoftWalk réduit de 45,2 % l'effort de marche et divise par 4 le risque de chute chez 420 seniors."
  },
  {
    "id": "X274",
    "excel_object_id": "OBJ107",
    "excel_doc_id": "D136",
    "info_type": "Protocole",
    "content": "Le vêtement D136 intègre des fibres musculaires électro-hydrauliques silencieuses et lavables en machine."
  },
  {
    "id": "X275",
    "excel_object_id": "OBJ108",
    "excel_doc_id": "D137",
    "info_type": "Fait",
    "content": "Le 12 novembre 2041, le CNRS-GEPEA, l'Université de Belgrade et Arup déploient BioFacade, des façades vitrées à micro-algues transformant les immeubles en forêts liquides."
  },
  {
    "id": "X276",
    "excel_object_id": "OBJ108",
    "excel_doc_id": "D137",
    "info_type": "Chiffre",
    "content": "Selon l'article D137 (RSER), BioFacade capte 88 kg de CO₂/m²/an (soit 4 arbres par m²), réduit de 42,5 % la consommation thermique et filtre 79 % des polluants."
  },
  {
    "id": "X277",
    "excel_object_id": "OBJ108",
    "excel_doc_id": "D137",
    "info_type": "Protocole",
    "content": "Les panneaux D137 font circuler des micro-algues Chlorella en circuit fermé qui adaptent leur densité optique au soleil."
  },
  {
    "id": "X278",
    "excel_object_id": "OBJ109",
    "excel_doc_id": "D138",
    "info_type": "Fait",
    "content": "Le 19 juin 2045, l'EPFL, l'Inserm et Stanford Medicine lancent BioPass, un timbre cutané indolore prévenant les maladies des semaines avant les symptômes."
  },
  {
    "id": "X279",
    "excel_object_id": "OBJ109",
    "excel_doc_id": "D138",
    "info_type": "Chiffre",
    "content": "Selon l'article D138 (Nature Biomedical Engineering), BioPass suit 40 marqueurs en continu, alerte 24 jours à l'avance et réduit de 68 % les hospitalisations d'urgence."
  },
  {
    "id": "X280",
    "excel_object_id": "OBJ109",
    "excel_doc_id": "D138",
    "info_type": "Protocole",
    "content": "Le timbre D138 utilise 400 micro-aiguilles d'hydrogel de 180 µm auto-alimentées par la chaleur et la sueur de la peau."
  },
  {
    "id": "X281",
    "excel_object_id": "OBJ110",
    "excel_doc_id": "D139",
    "info_type": "Fait",
    "content": "Le 3 octobre 2028, l'IRCAM, l'Institut Pasteur et le MIT Media Lab présentent BioSymphony, un orchestre vivant de douze cuves de levures génétiquement accordées."
  },
  {
    "id": "X282",
    "excel_object_id": "OBJ110",
    "excel_doc_id": "D139",
    "info_type": "Chiffre",
    "content": "Selon l'article D139 (Cell Systems), les levures maintiennent leur note à ±0,3 Hz pendant 180 jours et réagissent en 1,4 seconde aux visiteurs."
  },
  {
    "id": "X283",
    "excel_object_id": "OBJ110",
    "excel_doc_id": "D139",
    "info_type": "Protocole",
    "content": "L'installation D139 couple des oscillateurs génétiques synchronisés par détection du quorum à des capteurs piézoélectriques."
  },
  {
    "id": "X284",
    "excel_object_id": "OBJ111",
    "excel_doc_id": "D140",
    "info_type": "Fait",
    "content": "Le 18 avril 2032, l'ENS de Lyon, le CNRS et l'Imprimerie Nationale présentent Chrono-Encre, un livre en papier réimprimable 10 000 fois par un marque-page lumineux."
  },
  {
    "id": "X285",
    "excel_object_id": "OBJ111",
    "excel_doc_id": "D140",
    "info_type": "Chiffre",
    "content": "Selon l'article D140 (Angewandte Chemie), Chrono-Encre imprime à 600 ppp, résiste plus de 14 mois en plein jour et supporte 10 000 cycles sans batterie."
  },
  {
    "id": "X286",
    "excel_object_id": "OBJ111",
    "excel_doc_id": "D140",
    "info_type": "Protocole",
    "content": "La chimie D140 greffe des interrupteurs moléculaires diaryléthènes bistables directement sur les fibres de cellulose."
  },
  {
    "id": "X287",
    "excel_object_id": "OBJ112",
    "excel_doc_id": "D141",
    "info_type": "Fait",
    "content": "Le 29 juillet 2036, l'ONERA, l'École Polytechnique et Dyson dévoilent AeroShield, un parapluie invisible sans toile déviant la pluie par rideau d'air ionisé."
  },
  {
    "id": "X288",
    "excel_object_id": "OBJ112",
    "excel_doc_id": "D141",
    "info_type": "Chiffre",
    "content": "Selon l'article D141 (Physics of Fluids), AeroShield protège un diamètre de 2,2 mètres sous des rafales de 75 km/h avec seulement 21 dB et 240 grammes."
  },
  {
    "id": "X289",
    "excel_object_id": "OBJ112",
    "excel_doc_id": "D141",
    "info_type": "Protocole",
    "content": "L'appareil D141 utilise la propulsion électro-aérodynamique silencieuse sans aucune pièce mécanique tournante."
  },
  {
    "id": "X290",
    "excel_object_id": "OBJ113",
    "excel_doc_id": "D142",
    "info_type": "Fait",
    "content": "Le 9 février 2040, le MIT, l'IFTH et Cambridge lancent ThermoWeave, des vêtements caméléons inspirés du poulpe qui adaptent seuls couleur et épaisseur à la météo."
  },
  {
    "id": "X291",
    "excel_object_id": "OBJ113",
    "excel_doc_id": "D142",
    "info_type": "Chiffre",
    "content": "Selon l'article D142 (Advanced Materials), ThermoWeave assure le confort de -5 °C à +35 °C en modulant sa réflexion solaire de 18 % à 84 % sans batterie."
  },
  {
    "id": "X292",
    "excel_object_id": "OBJ113",
    "excel_doc_id": "D142",
    "info_type": "Protocole",
    "content": "Les fibres D142 combinent cristaux liquides cholestériques et polymères à mémoire de forme réagissant en 7,5 secondes."
  },
  {
    "id": "X293",
    "excel_object_id": "OBJ114",
    "excel_doc_id": "D143",
    "info_type": "Fait",
    "content": "Le 25 août 2043, le CNRS-ICN (Nice), l'Université de Kyoto et Givaudan dévoilent OlfactoPrint, un appareil de poche enregistrant et rejouant l'odeur d'un souvenir."
  },
  {
    "id": "X294",
    "excel_object_id": "OBJ114",
    "excel_doc_id": "D143",
    "info_type": "Chiffre",
    "content": "Selon l'article D143 (Science Advances), OlfactoPrint capture une odeur en 4 secondes et la restitue avec 94,2 % de fidélité grâce à 64 micro-capsules naturelles."
  },
  {
    "id": "X295",
    "excel_object_id": "OBJ114",
    "excel_doc_id": "D143",
    "info_type": "Protocole",
    "content": "Le dispositif D143 associe 256 capteurs graphène-récepteurs et une micro-nébulisation piézoélectrique sans trace résiduelle."
  },
  {
    "id": "X296",
    "excel_object_id": "OBJ115",
    "excel_doc_id": "D144",
    "info_type": "Fait",
    "content": "Le 12 septembre 2028, la TU Delft, l'ETH Zürich et le CSTB inaugurent MycoBrick, un béton vivant à champignons et bactéries qui rebouche ses fissures en 48 heures."
  },
  {
    "id": "X297",
    "excel_object_id": "OBJ115",
    "excel_doc_id": "D144",
    "info_type": "Chiffre",
    "content": "Selon l'article D144 (Nature Materials), MycoBrick colmate des fissures jusqu'à 3,5 mm en 48 heures et affiche un bilan carbone négatif de -145 kg CO₂/t."
  },
  {
    "id": "X298",
    "excel_object_id": "OBJ115",
    "excel_doc_id": "D144",
    "info_type": "Protocole",
    "content": "Le matériau D144 enferme des spores bactériennes dormantes dans des micro-billes d'argile réveillées par l'humidité."
  },
  {
    "id": "X299",
    "excel_object_id": "OBJ116",
    "excel_doc_id": "D145",
    "info_type": "Fait",
    "content": "Le 5 juin 2032, le CNRS, Carbios et le PNUE déploient 45 récifs flottants Plasti-Reef qui digèrent les plastiques en mer en 4 heures."
  },
  {
    "id": "X300",
    "excel_object_id": "OBJ116",
    "excel_doc_id": "D145",
    "info_type": "Chiffre",
    "content": "Selon l'article D145 (Nature Catalysis), Plasti-Reef décompose 99,6 % des six plastiques majeurs en 4 heures à 18 °C et élimine 3,8 millions de tonnes dès la première année."
  },
  {
    "id": "X301",
    "excel_object_id": "OBJ116",
    "excel_doc_id": "D145",
    "info_type": "Protocole",
    "content": "Les enzymes D145 sont fixées sur des grilles céramiques traversées par l'eau grâce à l'énergie des vagues."
  },
  {
    "id": "X302",
    "excel_object_id": "OBJ117",
    "excel_doc_id": "D146",
    "info_type": "Fait",
    "content": "Le 24 octobre 2036, Carbfix, l'ETH Zürich et LafargeHolcim mettent en service 200 tours Atmo-Carbone transformant le CO₂ de l'air en briques de construction."
  },
  {
    "id": "X303",
    "excel_object_id": "OBJ117",
    "excel_doc_id": "D146",
    "info_type": "Chiffre",
    "content": "Selon l'article D146 (Science), Atmo-Carbone capture 42 millions de tonnes de CO₂ par an à 28 €/tonne et moule des briques de 68 MPa en 12 heures."
  },
  {
    "id": "X304",
    "excel_object_id": "OBJ117",
    "excel_doc_id": "D146",
    "info_type": "Protocole",
    "content": "Le procédé D146 fait réagir le CO₂ capté avec de la poudre de basalte et de l'eau de mer sous 4 bars."
  },
  {
    "id": "X305",
    "excel_object_id": "OBJ118",
    "excel_doc_id": "D147",
    "info_type": "Fait",
    "content": "Le 17 mars 2040, le CNRS, les Chantiers de l'Atlantique et l'OMI lancent 120 porte-conteneurs WindWing-Cargo équipés de quatre ailes d'avion rigides."
  },
  {
    "id": "X306",
    "excel_object_id": "OBJ118",
    "excel_doc_id": "D147",
    "info_type": "Chiffre",
    "content": "Selon l'article D147 (Ocean Engineering), WindWing-Cargo réduit de 82,4 % la consommation de carburant à 17,5 nœuds sur 480 traversées."
  },
  {
    "id": "X307",
    "excel_object_id": "OBJ118",
    "excel_doc_id": "D147",
    "info_type": "Protocole",
    "content": "Les ailes rigides D147 de 55 mètres se replient télescopiquement en 90 secondes et s'orientent automatiquement par satellite."
  },
  {
    "id": "X308",
    "excel_object_id": "OBJ119",
    "excel_doc_id": "D148",
    "info_type": "Fait",
    "content": "Le 3 décembre 2044, l'AIMS, le CNRS-CRIOBE et le PNUE achèvent la restauration de 1 200 km de récifs coralliens résistants à la chaleur avec Coral-Guard."
  },
  {
    "id": "X309",
    "excel_object_id": "OBJ119",
    "excel_doc_id": "D148",
    "info_type": "Chiffre",
    "content": "Selon l'article D148 (Nature), Coral-Guard assure 91,4 % de survie corallienne à +3,5 °C et restaure 88,5 % de la biomasse de poissons récifaux."
  },
  {
    "id": "X310",
    "excel_object_id": "OBJ119",
    "excel_doc_id": "D148",
    "info_type": "Protocole",
    "content": "La méthode D148 associe en écloserie flottante des larves de coraux à des micro-algues thermotolérantes replantées par robots sous-marins."
  }
];
