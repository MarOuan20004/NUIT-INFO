import { NextResponse } from "next/server";
import { getAdminPassword } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const ok = (body.password?.trim() || "") === getAdminPassword();
    if (!ok) {
      return NextResponse.json(
        { authenticated: false, error: "Code administrateur incorrect." },
        { status: 401 }
      );
    }
    return NextResponse.json({ authenticated: true });
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Requête invalide." },
      { status: 400 }
    );
  }
}
