import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { ingestDocumentToRag } from "@/lib/rag";
import { deleteDocumentById, listDocuments } from "@/lib/store";

export const maxDuration = 60;

const CreateDocSchema = z.object({
  title: z.string().trim().min(3).max(160),
  category: z.string().trim().min(2).max(80),
  year: z.number().int().min(2006).max(2046),
  source: z.string().trim().min(2).max(160),
  content: z.string().trim().min(20).max(12000),
});

export async function GET() {
  const result = await listDocuments();
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json(
      { error: "Accès refusé : authentification administrateur requise." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = CreateDocSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Document invalide (vérifiez titre, année et contenu ≥ 20 car.)." },
        { status: 400 }
      );
    }

    const created = await ingestDocumentToRag(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'indexation du document." },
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

  const deleted = await deleteDocumentById(id);
  return NextResponse.json({ deleted });
}
