export interface YearCapsule {
  year: number;
  eraLabel: string;
  context: string;
}

export const TIMELINE_YEARS: number[] = Array.from(
  { length: 41 },
  (_, idx) => 2006 + idx
);

const CONTEXT_BY_YEAR: Record<number, string> = {
  2006: "Ouverture de la décennie des biotechnologies cellulaires et des communs scientifiques ouverts.",
  2007: "Première édition de la Nuit de l'Info et essor mondial de l'informatique nomade.",
  2008: "Coopération internationale à grande échelle autour de la physique fondamentale au CERN.",
  2009: "Montée des données ouvertes (Open Data) et des premiers ateliers citoyens de fabrication numérique.",
  2010: "Démocratisation des imprimantes 3D libres et de la réparation collaborative.",
  2011: "Accélération des réseaux d'énergies renouvelables distribuées et du logiciel libre embarqué.",
  2012: "Révolution de l'édition précise du génome et découverte confirmée du boson de Higgs.",
  2013: "Essor de la science citoyenne et du partage ouvert des publications scientifiques.",
  2014: "Premières missions robotiques cométaires (Rosetta / Philae) et matériaux biosourcés émergents.",
  2015: "Accord de Paris sur le climat et première écoute directe des ondes gravitationnelles.",
  2016: "Progrès majeurs en apprentissage par renforcement et en stockage stationnaire propre.",
  2017: "Standardisation du calcul portable dans le navigateur et architectures d'attention profonde.",
  2018: "Démocratisation des outils d'observation satellitaire pour le suivi des forêts et océans.",
  2019: "Première image directe d'un trou noir et vitalité des inventions low-tech du Concours Lépine.",
  2020: "Vaccins à ARN messager et résolution du repliement des protéines par apprentissage profond.",
  2021: "Déploiement de la science ouverte mondiale et nouvelles filières d'économie circulaire.",
  2022: "Premières lumières infrarouges du télescope James Webb et percée en fusion inertielle.",
  2023: "Rendements solaires record en tandem pérovskite-silicium et essor de l'IA générative ouverte.",
  2024: "Reconnaissance Nobel de l'IA scientifique et premiers traitements CRISPR approuvés.",
  2025: "Industrialisation des batteries sodium-ion sans cobalt et sobriété matérielle accrue.",
  2026: "20e édition de la Nuit de l'Info : point de bascule entre archives avérées et souvenirs rapportés de 2046.",
  2027: "Souvenir 2046 · Premiers standards mondiaux d'interopérabilité ouverte entre agents et services publics.",
  2028: "Souvenir 2046 · Généralisation des îlots de fraîcheur urbains et des sols perméables en Europe.",
  2029: "Souvenir 2046 · Coopératives locales d'énergie solaire partagée entre immeubles et quartiers.",
  2030: "Souvenir 2046 · Nouveaux matériaux de construction bas-carbone issus de filières agricoles recyclées.",
  2031: "Souvenir 2046 · Déploiement des bétons vivants auto-cicatrisants sur les ouvrages urbains.",
  2032: "Souvenir 2046 · Diagnostics médicaux frugaux hors-ligne accessibles dans les dispensaires isolés.",
  2033: "Souvenir 2046 · Réseaux ferroviaires régionaux autonomes et logistique fluviale décarbonée.",
  2034: "Souvenir 2046 · Outils open-source d'accessibilité universelle en temps réel sans dépendance cloud.",
  2035: "Souvenir 2046 · Recyclage enzymatique intégral des plastiques complexes à température ambiante.",
  2036: "Souvenir 2046 · Bibliothèques mondiales d'archives résilientes préservant savoirs et langues rares.",
  2037: "Souvenir 2046 · Façades bio-solaires à micro-algues couplant ombrage thermique et capture carbone.",
  2038: "Souvenir 2046 · Capteurs agricoles passifs divisant par deux la consommation d'eau d'irrigation.",
  2039: "Souvenir 2046 · Micro-hydraulique gravitaire urbaine valorisant les eaux pluviales de quartier.",
  2040: "Souvenir 2046 · Ordinateurs modulaires réparables conçus pour une durée de vie de vingt ans.",
  2041: "Souvenir 2046 · Renaturation massive des corridors fluviaux et retour de la biodiversité côtière.",
  2042: "Souvenir 2046 · Restauration active des récifs coralliens par supports imprimés bioréceptifs.",
  2043: "Souvenir 2046 · Réseaux de recherche fédérés entraînant des modèles scientifiques sobres et auditables.",
  2044: "Souvenir 2046 · Alliages recyclés à boucle fermée réduisant drastiquement l'extraction minière.",
  2045: "Souvenir 2046 · Villes à énergie positive couplant géothermie douce, stockage salin et mobilité active.",
  2046: "Souvenir 2046 · Horizon de notre voyage temporel : une sobriété ingénieuse au service du vivant.",
};

export function getYearCapsule(year: number): YearCapsule {
  const safeYear = Math.min(2046, Math.max(2006, Math.round(year)));
  return {
    year: safeYear,
    eraLabel:
      safeYear <= 2026
        ? "Archive avérée · 2006–2026"
        : "Souvenir du futur · 2027–2046",
    context:
      CONTEXT_BY_YEAR[safeYear] ??
      "Année jalon de la traversée 2006–2046.",
  };
}
