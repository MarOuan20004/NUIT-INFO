import type { Exhibit } from "./types";

export const EXHIBIT_IMAGE_BY_SLUG: Record<string, string> = {
  "cellules-ips-yamanaka-2006": "/images/exhibits/ips-2006.webp",
  "lhc-cern-cooperation-2008": "/images/exhibits/lhc-2008.webp",
  "impression-3d-reprap-2010": "/images/exhibits/reprap-2010.webp",
  "crispr-cas9-2012": "/images/exhibits/crispr-2012.webp",
  "ondes-gravitationnelles-ligo-2015": "/images/exhibits/ligo-2015.webp",
  "webassembly-standard-ouvert-2017": "/images/exhibits/wasm-2017.webp",
  "concours-lepine-dessalement-solaire": "/images/exhibits/lepine-2019.webp",
  "alphafold-repliement-proteines-2020": "/images/exhibits/alphafold-2020.webp",
  "telescope-spatial-james-webb-2022": "/images/exhibits/jwst-2022.webp",
  "cellules-tandem-perovskite-silicium": "/images/exhibits/perovskite-2023.webp",
  "batteries-sodium-ion-stationnaires-2025": "/images/exhibits/sodium-2025.webp",
  "forets-urbaines-capteurs-passifs-2028": "/images/exhibits/canopee-2028.webp",
  "beton-vivant-mycelium-auto-cicatrisant-2031": "/images/exhibits/mycelium-2031.webp",
  "lunettes-traduction-langue-signes-locale-2034": "/images/exhibits/opensign-2034.webp",
  "reseau-micro-hydraulique-urbain-2039": "/images/exhibits/hydrocite-2039.webp",
  "recifs-imprimes-symbiose-thermique-2042": "/images/exhibits/corail-2042.webp",
  "collecteur-eau-atmospherique-solaire-2046": "/images/exhibits/eau-atm-2046.webp",
};

/**
 * Résout l'image d'une œuvre de façon résiliente :
 * 1. Utilise image_url si renseigné et sûr (chemin local /images/... ou https://...)
 * 2. Sinon, associe automatiquement l'asset local par slug (zéro casse avant migration SQL)
 */
export function resolveExhibitImageUrl(
  exhibit: Pick<Exhibit, "slug" | "image_url">
): string {
  const explicit = exhibit.image_url?.trim();
  if (
    explicit &&
    (explicit.startsWith("/") ||
      explicit.startsWith("https://") ||
      explicit.startsWith("http://"))
  ) {
    return explicit;
  }
  return EXHIBIT_IMAGE_BY_SLUG[exhibit.slug] ?? "";
}

export function withResolvedImage<T extends Pick<Exhibit, "slug" | "image_url">>(
  exhibit: T
): T {
  return {
    ...exhibit,
    image_url: resolveExhibitImageUrl(exhibit),
  };
}
