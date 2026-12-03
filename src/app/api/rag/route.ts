import { NextResponse } from "next/server";
import { z } from "zod";
import { answerMuseumQuestionWithRag } from "@/lib/rag";

export const maxDuration = 60;

const RagQuerySchema = z.object({
  question: z.string().trim().min(2).max(500),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RagQuerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Question invalide (2 à 500 caractères)." },
        { status: 400 }
      );
    }

    const result = await answerMuseumQuestionWithRag(parsed.data.question);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Erreur du moteur RAG" },
      { status: 500 }
    );
  }
}
