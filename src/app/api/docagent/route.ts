import { NextResponse } from "next/server";
import { z } from "zod";
import { runDocAgentPipeline } from "@/lib/doc-agent";

export const maxDuration = 60;

const DocAgentSchema = z.object({
  text: z.string().trim().min(15).max(8000),
  instruction: z.string().trim().max(400).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = DocAgentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez fournir au moins 15 caractères de texte/document." },
        { status: 400 }
      );
    }

    const result = await runDocAgentPipeline(
      parsed.data.text,
      parsed.data.instruction
    );
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'exécution de DocAgent" },
      { status: 500 }
    );
  }
}
