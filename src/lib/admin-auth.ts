export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "MUSEE2026";
}

export function verifyAdminRequest(request: Request): boolean {
  const provided = request.headers.get("x-admin-password")?.trim() || "";
  return provided.length > 0 && provided === getAdminPassword();
}
