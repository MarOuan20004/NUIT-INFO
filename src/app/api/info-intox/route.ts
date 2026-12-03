import { NextResponse } from "next/server";
import { z } from "zod";
import { analyzeInfoIntox } from "@/lib/info-intox";

export const maxDuration = 60;

const InfoIntoxSchema = z.object({
  text: z.string().trim().min(15).max(6000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = InfoIntoxSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez coller un texte d'au moins 15 caractères." },
        { status: 400 }
      );
    }

    const result = await analyzeInfoIntox(parsed.data.text);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'analyse Info ou Intox" },
      { status: 500 }
    );
  }
}
