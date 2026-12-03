import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Musée des Réussites de l'Humanité (2006–2046) · Nuit de l'Info 2026",
  description:
    "Visites en ligne, Voyage Guidé, Mode Exploration Libre 2006–2046, photographies d'archives, RAG Supabase pgvector, DocAgent, Info ou Intox, Serveur MCP et console Admin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Polices officielles du Louvre : EB Garamond, Montserrat et Roboto */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-[#1A1A1A] antialiased selection:bg-[#007A7C] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#007A7C] focus:px-5 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content" className="mx-auto max-w-[1280px] px-5 py-10 md:px-10">
          {children}
        </main>
        <footer className="mt-20 border-t border-[#1A1A1A] bg-black text-white">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-5 py-10 text-xs text-[#C6C6C6] sm:flex-row md:px-10">
            <div className="text-center sm:text-left">
              <p className="font-louvre-serif text-lg tracking-[0.14em] uppercase text-white">
                Musée des Réussites · 2006–2046
              </p>
              <p className="mt-1 text-[11px] text-[#9E9E9E]">
                Faits documentés (2006–2026) &amp; souvenirs rapportés de 2046
              </p>
            </div>
            <p className="font-louvre-label text-[11px] tracking-wider uppercase text-[#9E9E9E]">
              20e Nuit de l&apos;Info · Next.js · Supabase pgvector · Gemini · MCP
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
