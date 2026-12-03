import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildDataDetectiveReport,
  recordAuditDecision,
} from "@/lib/data-detective";

const AuditDecisionSchema = z.object({
  exhibitId: z.string().min(1),
  exhibitTitle: z.string().min(1),
  anomalyType: z.string().min(1),
  initialMetric: z.number(),
  correctedMetric: z.number(),
  decision: z.enum(["accepted", "flagged"]),
  reason: z.string().trim().min(3).max(500),
  reviewer: z.string().trim().max(80).optional(),
});

export async function GET() {
  const report = await buildDataDetectiveReport();
  return NextResponse.json(report);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = AuditDecisionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Décision ou motif invalide (minimum 3 caractères)." },
        { status: 400 }
      );
    }

    const log = await recordAuditDecision(parsed.data);
    return NextResponse.json({ log }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer la décision d'audit" },
      { status: 500 }
    );
  }
}
