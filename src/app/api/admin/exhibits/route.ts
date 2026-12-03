import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { ingestExhibitToRag } from "@/lib/rag";
import { deleteExhibitById } from "@/lib/store";

export const maxDuration = 60;

const AdminExhibitSchema = z.object({
  title: z.string().trim().min(3).max(140),
  year: z.number().int().min(2006).max(2046),
  hall: z.string().trim().min(2).max(80),
  inventor: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(10).max(400),
  details: z.string().trim().min(15).max(4000),
  source_url: z.string().trim().max(300).optional(),
  image_url: z.string().trim().max(400).optional(),
  impact_score: z.number().int().min(0).max(100).optional(),
  trust_status: z.enum(["verified", "uncertain", "intox"]).optional(),
});

export async function POST(request: Request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json(
      { error: "Accès refusé : authentification administrateur requise." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = AdminExhibitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données d'œuvre invalides.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const created = await ingestExhibitToRag(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la création de l'œuvre." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json(
      { error: "Accès refusé : authentification administrateur requise." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Identifiant manquant." }, { status: 400 });
  }

  const deleted = await deleteExhibitById(id);
  return NextResponse.json({ deleted });
}
