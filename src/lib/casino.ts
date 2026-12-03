import { generateGeminiJson } from "./gemini";
import { retrieveRelevantExhibits } from "./rag";
import { getOrCreateCasinoSession, saveCasinoSession } from "./store";
import type { CasinoCard, CasinoSession } from "./types";

const CURATED_DECK: CasinoCard[] = [
  {
    id: "card-crispr-2012",
    title: "Ciseaux moléculaires CRISPR-Cas9",
    year: 2012,
    hall: "Santé & Vivant",
    pitch:
      "Une équipe franco-américaine démontre qu'un ARN guide programmable permet à Cas9 de couper l'ADN à un site exact, révolutionnant la génétique.",
    rarity: "Légendaire",
    isBluff: false,
    revealExplanation:
      "Authentique ! Publication fondatrice de 2012 par Emmanuelle Charpentier et Jennifer Doudna (Nobel de chimie 2020).",
    advisorOdds: 89,
    advisorHint:
      "Le RAG retrouve des archives vérifiées solides en génétique structurale autour de 2012.",
  },
  {
    id: "card-bluff-gravite-2018",
    title: "Semelles anti-gravité magnétiques (Concours Lépine 2018)",
    year: 2018,
    hall: "Concours Lépine & Hasards Heureux",
    pitch:
      "Des chaussures contenant deux aimants inversés permettent à n'importe quel piéton de léviter à 40 cm au-dessus du bitume sans source d'énergie.",
    rarity: "Rare",
    isBluff: true,
    revealExplanation:
      "Bluff de l'Obscure IA ! En vertu du théorème d'Earnshaw, la lévitation magnétique statique sur bitume non supraconducteur est physiquement impossible.",
    advisorOdds: 14,
    advisorHint:
      "Probabilité faible : aucune corrélation dans le catalogue vérifié et violation du théorème d'Earnshaw.",
  },
  {
    id: "card-perovskite-2023",
    title: "Cellules solaires tandem Pérovskite-Silicium",
    year: 2023,
    hall: "Climat & Énergie",
    pitch:
      "En empilant une couche de pérovskite sur du silicium classique, des chercheurs dépassent les 33 % de rendement photovoltaïque en captant deux spectres lumineux.",
    rarity: "Rare",
    isBluff: false,
    revealExplanation:
      "Authentique ! Record validé en 2023 dépassant la limite théorique Shockley-Queisser d'une jonction simple en silicium.",
    advisorOdds: 84,
    advisorHint:
      "Forte cohérence avec les fiches Climat & Énergie du musée et les lois optiques multi-jonctions.",
  },
  {
    id: "card-bluff-telepathie-2038",
    title: "Routeur Wi-Fi neuronal sans capteur (2038)",
    year: 2038,
    hall: "IA & Sciences",
    pitch:
      "Un simple routeur domestique lit directement les phrases pensées par toute une pièce à 15 mètres grâce aux ondes 7G, sans aucun casque ni électrode.",
    rarity: "Légendaire",
    isBluff: true,
    revealExplanation:
      "Bluff de l'Obscure IA ! Les ondes centimétriques domestiques ne permettent pas de décoder des signaux synaptiques sémantiques à distance.",
    advisorOdds: 21,
    advisorHint:
      "Alerte bruit/rapport signal : atténuation électromagnétique trop élevée pour une lecture sémantique sans capteur.",
  },
  {
    id: "card-mycelium-2031",
    title: "Béton biosourcé auto-cicatrisant au mycélium",
    year: 2031,
    hall: "Climat & Énergie",
    pitch:
      "Des spores fongiques encapsulées dans des granulats recyclés déclenchent une biominéralisation de calcite dès qu'une microfissure laisse entrer l'humidité.",
    rarity: "Rare",
    isBluff: false,
    revealExplanation:
      "Réussite issue des souvenirs 2046 (basée sur les recherches réelles en béton bactérien/fongique auto-cicatrisant amorcées dès les années 2020).",
    advisorOdds: 74,
    advisorHint:
      "Cohérent avec les travaux sur la biominéralisation et présent dans les archives 2027–2046.",
  },
  {
    id: "card-bluff-eau-seche-2029",
    title: "Comprimés d'eau déshydratée instantanée",
    year: 2029,
    hall: "Concours Lépine & Hasards Heureux",
    pitch:
      "Une pastille de 2 grammes qu'il suffit de dissoudre dans un verre d'eau du robinet pour obtenir instantanément un litre d'eau pure supplémentaire.",
    rarity: "Commune",
    isBluff: true,
    revealExplanation:
      "Bluff classique ! Il est impossible de créer 1 litre d'eau en ajoutant une pastille dans de l'eau (conservation de la masse).",
    advisorOdds: 9,
    advisorHint:
      "Contradiction mathématique évidente sur la conservation de la masse.",
  },
  {
    id: "card-wasm-2017",
    title: "WebAssembly (Wasm) dans les navigateurs",
    year: 2017,
    hall: "IA & Sciences",
    pitch:
      "Un format binaire portable permet d'exécuter du code compilé quasi-natif (IA locale, moteurs 3D) directement dans le navigateur web.",
    rarity: "Commune",
    isBluff: false,
    revealExplanation:
      "Authentique ! Lancé en 2017 et standardisé par le W3C pour le calcul haute performance sur le web.",
    advisorOdds: 91,
    advisorHint:
      "Correspondance directe avec les fiches vérifiées du pôle IA & Sciences.",
  },
];

export async function drawCasinoCard(
  useAiGeneration = false
): Promise<{ card: CasinoCard; usedGemini: boolean }> {
  if (useAiGeneration) {
    const wantBluff = Math.random() < 0.5;
    const { data, usedGemini } = await generateGeminiJson<{
      title: string;
      year: number;
      hall: string;
      pitch: string;
      rarity: "Commune" | "Rare" | "Légendaire";
      revealExplanation: string;
    }>(
      "Tu es le croupier de 'l'Obscure IA' dans un musée des réussites de l'Humanité (2006-2046). Crée une carte de jeu TCG pour un duel de Bluff Temporel (zéro argent réel). Réponds en JSON strict: {title, year (2006..2046), hall, pitch (2 phrases max), rarity ('Commune'|'Rare'|'Légendaire'), revealExplanation}.",
      wantBluff
        ? "Génère une FAUSSE invention séduisante mais scientifiquement impossible ou absurde (isBluff=true)."
        : "Génère une VRAIE réussite scientifique récente (2006-2026) ou une innovation très crédible de 2027-2046 (isBluff=false)."
    );

    if (data?.title && data?.pitch) {
      const rag = await retrieveRelevantExhibits(
        `${data.title} ${data.pitch}`,
        2
      );
      const topSim = rag.matches[0]?.similarity ?? 0.25;
      const baseProb = wantBluff
        ? Math.round(18 + Math.random() * 27)
        : Math.round(62 + topSim * 30);
      return {
        card: {
          id: `card-ai-${Date.now()}`,
          title: data.title,
          year: Math.min(2046, Math.max(2006, Math.round(data.year || 2032))),
          hall: data.hall || "IA & Sciences",
          pitch: data.pitch,
          rarity: data.rarity || "Rare",
          isBluff: wantBluff,
          revealExplanation: data.revealExplanation,
          advisorOdds: Math.min(95, Math.max(8, baseProb)),
          advisorHint:
            rag.matches.length > 0
              ? `Le Conseiller RAG compare avec « ${rag.matches[0].title} » (similarité ${Math.round(topSim * 100)} %).`
              : "Peu d'archives similaires dans le catalogue : évaluez la cohérence physique.",
        },
        usedGemini,
      };
    }
  }

  const pick =
    CURATED_DECK[Math.floor(Math.random() * CURATED_DECK.length)];
  return { card: pick, usedGemini: false };
}

export async function getCasinoState(
  sessionId: string
): Promise<CasinoSession> {
  return getOrCreateCasinoSession(sessionId);
}

export async function playCasinoBet(input: {
  sessionId: string;
  card: CasinoCard;
  guessIsBluff: boolean;
  betAmount: number;
}): Promise<{
  won: boolean;
  deltaTokens: number;
  session: CasinoSession;
  message: string;
}> {
  const session = await getOrCreateCasinoSession(input.sessionId);
  const safeTokens = session.tokens <= 0 ? 50 : session.tokens; // Recharge gratuite automatique (zéro argent réel)
  const stake = Math.min(safeTokens, Math.max(5, Math.round(input.betAmount)));

  const won = input.guessIsBluff === input.card.isBluff;
  const multiplier = input.card.rarity === "Légendaire" ? 2 : 1;
  const deltaTokens = won ? stake * multiplier : -stake;

  let nextTokens = Math.max(0, safeTokens + deltaTokens);
  let bonusRecharge = false;
  if (nextTokens === 0) {
    nextTokens = 50; // Jetons de curiosité gratuits illimités
    bonusRecharge = true;
  }

  const alreadyUnlocked = session.unlocked_cards.some(
    (c) => c.id === input.card.id || c.title === input.card.title
  );
  const nextCards =
    won && !alreadyUnlocked
      ? [input.card, ...session.unlocked_cards].slice(0, 24)
      : session.unlocked_cards;

  const updated = await saveCasinoSession({
    ...session,
    tokens: nextTokens,
    wins: session.wins + (won ? 1 : 0),
    losses: session.losses + (won ? 0 : 1),
    unlocked_cards: nextCards,
  });

  const message = won
    ? `Bien joué ! +${deltaTokens} Jetons de Curiosité.${
        !alreadyUnlocked
          ? ` Carte « ${input.card.title} » (${input.card.rarity}) débloquée dans votre album TCG !`
          : ""
      }`
    : `L'Obscure IA vous a piégé (${deltaTokens} jetons).${
        bonusRecharge
          ? " Vous recevez automatiquement 50 Jetons de Curiosité gratuits pour continuer !"
          : ""
      }`;

  return { won, deltaTokens, session: updated, message };
}
