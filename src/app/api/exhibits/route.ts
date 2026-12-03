import { NextResponse } from "next/server";
import { z } from "zod";
import { ingestExhibitToRag, retrieveRelevantExhibits } from "@/lib/rag";
import { listExhibits } from "@/lib/store";

export const maxDuration = 60;

const CreateExhibitSchema = z.object({
  title: z.string().trim().min(3).max(140),
  year: z.number().int().min(2006).max(2046),
  hall: z.string().trim().min(2).max(80),
  inventor: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(10).max(400),
  details: z.string().trim().min(15).max(4000),
  source_url: z.string().trim().max(300).optional(),
  image_url: z.string().trim().max(400).optional(),
  impact_score: z.number().int().min(0).max(100).nullable().optional(),
  trust_status: z.enum(["verified", "uncertain", "intox"]).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (query) {
    const rag = await retrieveRelevantExhibits(query, 6);
    return NextResponse.json({
      exhibits: rag.matches,
      mode: "rag-search",
      ragBackend: rag.backend,
      usedGeminiEmbedding: rag.usedGeminiEmbedding,
    });
  }

  const { exhibits, storageMode } = await listExhibits();
  return NextResponse.json({
    exhibits,
    mode: "catalog",
    storageMode,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateExhibitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const result = await ingestExhibitToRag(parsed.data);
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'ajout de l'œuvre au musée" },
      { status: 500 }
    );
  }
}
