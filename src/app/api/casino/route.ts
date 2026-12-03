import { NextResponse } from "next/server";
import { z } from "zod";
import {
  drawCasinoCard,
  getCasinoState,
  playCasinoBet,
} from "@/lib/casino";

export const maxDuration = 60;

const CasinoActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("draw"),
    sessionId: z.string().min(3).max(80),
    useAi: z.boolean().optional(),
  }),
  z.object({
    action: z.literal("bet"),
    sessionId: z.string().min(3).max(80),
    guessIsBluff: z.boolean(),
    betAmount: z.number().int().min(5).max(10000),
    card: z.object({
      id: z.string(),
      title: z.string(),
      year: z.number(),
      hall: z.string(),
      pitch: z.string(),
      rarity: z.enum(["Commune", "Rare", "Légendaire"]),
      isBluff: z.boolean(),
      revealExplanation: z.string(),
      advisorOdds: z.number(),
      advisorHint: z.string(),
    }),
  }),
]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId") || "default-voyageur";
  const [session, drawn] = await Promise.all([
    getCasinoState(sessionId),
    drawCasinoCard(false),
  ]);
  return NextResponse.json({
    session,
    card: drawn.card,
    usedGemini: drawn.usedGemini,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CasinoActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Requête Casino invalide", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (parsed.data.action === "draw") {
      const [session, drawn] = await Promise.all([
        getCasinoState(parsed.data.sessionId),
        drawCasinoCard(Boolean(parsed.data.useAi)),
      ]);
      return NextResponse.json({
        session,
        card: drawn.card,
        usedGemini: drawn.usedGemini,
      });
    }

    const outcome = await playCasinoBet({
      sessionId: parsed.data.sessionId,
      card: parsed.data.card,
      guessIsBluff: parsed.data.guessIsBluff,
      betAmount: parsed.data.betAmount,
    });
    return NextResponse.json(outcome);
  } catch {
    return NextResponse.json(
      { error: "Erreur dans le salon All-In" },
      { status: 500 }
    );
  }
}
