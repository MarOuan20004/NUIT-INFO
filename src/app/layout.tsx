import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Musée des Réussites de l'Humanité (2006–2046) · Nuit de l'Info 2026",
  description:
    "Musée interactif des réussites de l'Humanité (2006–2046) avec frise chronologique fluide, RAG Supabase pgvector, DocAgent multi-agents, Info ou Intox et serveur MCP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#FAF8F4] font-sans text-[#141413] antialiased selection:bg-[#1B3B6F] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#1B3B6F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          {children}
        </main>
        <footer className="mt-20 border-t border-[#E3DDD2] bg-[#F2EFE8]/60 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-[#5C5952] sm:flex-row md:px-8">
            <p className="font-serif text-sm text-[#141413]">
              Musée des Réussites de l&apos;Humanité · 2006–2046
            </p>
            <p>
              20e Nuit de l&apos;Info · Next.js, Supabase pgvector, Gemini &amp; MCP
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
