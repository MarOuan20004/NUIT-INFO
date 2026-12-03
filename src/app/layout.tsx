import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Musée des Réussites de l'Humanité (2006–2046) · Nuit de l'Info 2026",
  description:
    "Musée interactif des inventions 2006–2046 avec RAG Supabase pgvector, DocAgent multi-agents, Data Detective, Info ou Intox, Casino All-In et serveur MCP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#091224] font-sans text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
        >
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content" className="mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
        <footer className="mt-16 border-t border-slate-800/80 py-6 text-center text-xs text-slate-400">
          Nuit de l&apos;Info 2026 (20e édition) · Musée des Réussites de
          l&apos;Humanité (2006–2046) · Propulsé par Next.js, Supabase pgvector,
          Gemini &amp; MCP
        </footer>
      </body>
    </html>
  );
}
