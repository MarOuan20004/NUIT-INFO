"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Compass,
  Cpu,
  Database,
  FileText,
  Layers,
  Lock,
  Play,
  ShieldAlert,
} from "lucide-react";
import ExhibitImage from "@/components/ExhibitImage";
import type { Exhibit, MuseumDocument } from "@/lib/types";

export default function HomePage() {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [documents, setDocuments] = useState<MuseumDocument[]>([]);
  const [storageMode, setStorageMode] = useState<string>("loading");
  const [previewIndex, setPreviewIndex] = useState<number>(0);

  useEffect(() => {
    void Promise.all([
      fetch("/api/exhibits").then((r) => r.json()),
      fetch("/api/admin/documents").then((r) => r.json()),
    ]).then(([exData, docData]) => {
      const list: Exhibit[] = (exData.exhibits ?? []).sort(
        (a: Exhibit, b: Exhibit) => a.year - b.year
      );
      setExhibits(list);
      if (exData.storageMode) setStorageMode(exData.storageMode);
      setDocuments(docData.documents ?? []);
      const alphaIdx = list.findIndex((e) => e.year === 2020);
      if (alphaIdx >= 0) setPreviewIndex(alphaIdx);
    });
  }, []);

  const previewExhibit = exhibits[previewIndex] ?? exhibits[0] ?? null;
  const distinctHalls = useMemo(
    () => new Set(exhibits.map((e) => e.hall)).size,
    [exhibits]
  );

  const quickTimelineExhibits = useMemo(() => {
    if (exhibits.length <= 8) return exhibits;
    const step = (exhibits.length - 1) / 7;
    return Array.from({ length: 8 }, (_, i) => exhibits[Math.round(i * step)]);
  }, [exhibits]);

  return (
    <div className="space-y-16">
      {/* Hero Institutionnel Noir Absolu (style Louvre.fr/visites-en-ligne) */}
      <section className="bg-black text-white p-7 md:p-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
          <span className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFDB7D]">
            Visite en ligne · 40 ans d&apos;innovations &amp; d&apos;imagination
          </span>
          <span className="inline-flex items-center gap-1.5 font-louvre-label text-[11px] uppercase tracking-[0.14em] text-[#C6C6C6]">
            <Database className="h-3.5 w-3.5 text-[#1BA39C]" aria-hidden="true" />
            {storageMode === "supabase"
              ? "Supabase PostgreSQL + pgvector"
              : "Catalogue Local + RAG"}
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6C6C6]">
                Musée · 2006–2046
              </p>
              <h1 className="font-louvre-serif mt-3 text-4xl font-normal leading-[1.08] text-white md:text-6xl">
                Explorez le passé.
                <br />
                <span className="italic text-[#E5E5E5]">
                  Imaginez le futur.
                </span>
              </h1>
            </div>

            <p className="max-w-lg text-sm font-light leading-relaxed text-[#C6C6C6] md:text-base">
              De retour d&apos;une projection en 2046, nous avons rassemblé les
              réussites de l&apos;Humanité : faits scientifiques documentés
              (2006–2026) et souvenirs prospectifs (2027–2046), illustrés par
              nos photographies d&apos;archives et reliés à notre moteur RAG.
            </p>

            {/* Mini-frise chronologique sobre */}
            {quickTimelineExhibits.length > 0 && (
              <div className="space-y-3 pt-2">
                <p className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E9E9E]">
                  Sélection rapide d&apos;une année
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickTimelineExhibits.map((ex) => {
                    const realIdx = exhibits.findIndex((item) => item.id === ex.id);
                    const active = realIdx === previewIndex;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setPreviewIndex(realIdx)}
                        className={`font-louvre-label px-3 py-1.5 text-xs font-semibold tabular-nums transition ${
                          active
                            ? "bg-white text-black"
                            : "border border-white/25 text-[#E5E5E5] hover:border-white hover:text-white"
                        }`}
                      >
                        {ex.year}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Photographie en majesté */}
          <div className="lg:col-span-6">
            {previewExhibit ? (
              <div
                key={previewExhibit.id}
                className="group relative overflow-hidden bg-[#1A1A1A] animate-year-next"
              >
                <ExhibitImage
                  exhibit={previewExhibit}
                  aspectClassName="aspect-[16/10]"
                  priority
                  overlayGradient
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex flex-wrap items-center gap-3 font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em]">
                    <span className="bg-[#007A7C] px-2.5 py-1 text-white">
                      {previewExhibit.year}
                    </span>
                    <span className="text-[#FFDB7D]">
                      {previewExhibit.trust_status === "verified"
                        ? "Fait documenté"
                        : "Vision 2046"}
                    </span>
                    <span className="text-[#C6C6C6]">{previewExhibit.hall}</span>
                  </div>
                  <h2 className="font-louvre-serif mt-2.5 text-2xl font-normal text-white md:text-[28px] leading-tight">
                    {previewExhibit.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs font-light text-[#E5E5E5]">
                    {previewExhibit.summary}
                  </p>
                </div>
              </div>
            ) : (
              <div className="aspect-[16/10] bg-[#1A1A1A]" />
            )}
          </div>
        </div>
      </section>

      {/* LES DEUX PORTES MONUMENTALES : Guided Journey & Exploration Mode */}
      <section aria-label="Portes d'entrée du Musée" className="space-y-6">
        <div className="flex items-end justify-between border-b border-[#E5E5E5] pb-4">
          <div>
            <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
              Choisissez votre parcours
            </p>
            <h2 className="font-louvre-serif mt-1 text-3xl font-normal text-black md:text-4xl">
              Deux manières de visiter le musée
            </h2>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Door 01 — Guided Journey */}
          <Link
            href="/guided"
            className="group flex flex-col justify-between border border-[#E5E5E5] bg-[#F6F6F6] p-8 md:p-10 transition hover:border-black"
          >
            <div className="space-y-5">
              <div className="flex items-baseline justify-between border-b border-[#E5E5E5] pb-4">
                <span className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5A5A5A]">
                  Porte 01 · Parcours chronologique
                </span>
                <span className="font-louvre-serif text-2xl text-black">
                  2006 → 2046
                </span>
              </div>

              <h3 className="font-louvre-serif text-3xl font-normal leading-tight text-black md:text-4xl">
                Prendre le Voyage Guidé
              </h3>
              <p className="text-sm font-light leading-relaxed text-[#333333]">
                Laissez le temps se dérouler. Traversez 40 ans d&apos;innovations
                en mode cinématique : photographies plein cadre, contexte
                d&apos;époque, lecture automatique et contrôles clavier.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-louvre-label text-[11px] uppercase tracking-[0.14em] text-[#5A5A5A]">
                <span className="inline-flex items-center gap-1.5 text-black font-semibold">
                  <Play className="h-3.5 w-3.5 text-[#007A7C]" aria-hidden="true" />
                  {exhibits.length || 17} étapes illustrées
                </span>
                <span>•</span>
                <span>Lecture auto &amp; touches ← →</span>
              </div>

              <span className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition group-hover:bg-[#007A7C]">
                Entrer dans le Voyage Guidé
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Door 02 — Free Exploration Mode */}
          <Link
            href="/explore"
            className="group flex flex-col justify-between border border-[#E5E5E5] bg-white p-8 md:p-10 transition hover:border-black"
          >
            <div className="space-y-5">
              <div className="flex items-baseline justify-between border-b border-[#E5E5E5] pb-4">
                <span className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5A5A5A]">
                  Porte 02 · Accès libre
                </span>
                <span className="font-louvre-serif text-2xl text-black">
                  {distinctHalls || 5} Pôles · 41 Ans
                </span>
              </div>

              <h3 className="font-louvre-serif text-3xl font-normal leading-tight text-black md:text-4xl">
                Entrer en Mode Exploration
              </h3>
              <p className="text-sm font-light leading-relaxed text-[#333333]">
                Votre visite, vos choix. Parcourez librement les pôles du musée,
                la frise continue des 41 années, la recherche RAG en galerie
                visuelle et votre Carnet de visite personnel.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-louvre-label text-[11px] uppercase tracking-[0.14em] text-[#5A5A5A]">
                <span className="inline-flex items-center gap-1.5 text-black font-semibold">
                  <Compass className="h-3.5 w-3.5 text-[#007A7C]" aria-hidden="true" />
                  Index des galeries &amp; Frise 41 ans
                </span>
                <span>•</span>
                <span>RAG visuel &amp; Carnet</span>
              </div>

              <span className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-[#007A7C] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition group-hover:bg-[#005F61]">
                Ouvrir l&apos;Exploration Libre
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Compteurs vivants du Musée (bande Pierre #F6F6F6) */}
      <section className="grid divide-y divide-[#E5E5E5] border border-[#E5E5E5] bg-[#F6F6F6] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-[#5A5A5A]">
            <Layers className="h-4 w-4 text-[#007A7C]" aria-hidden="true" />
            <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em]">
              Galeries
            </span>
          </div>
          <p className="font-louvre-serif pt-1 text-4xl text-black">
            {distinctHalls || 5}
          </p>
          <p className="text-xs text-[#5A5A5A]">pôles thématiques actifs</p>
        </div>

        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-[#5A5A5A]">
            <Compass className="h-4 w-4 text-[#007A7C]" aria-hidden="true" />
            <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em]">
              Collections
            </span>
          </div>
          <p className="font-louvre-serif pt-1 text-4xl text-black">
            {exhibits.length || 17}
          </p>
          <p className="text-xs text-[#5A5A5A]">
            œuvres photographiées &amp; indexées
          </p>
        </div>

        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-[#5A5A5A]">
            <FileText className="h-4 w-4 text-[#007A7C]" aria-hidden="true" />
            <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em]">
              Archives Admin
            </span>
          </div>
          <p className="font-louvre-serif pt-1 text-4xl text-black">
            {documents.length}
          </p>
          <p className="text-xs text-[#5A5A5A]">
            documents versés au corpus RAG
          </p>
        </div>

        <Link
          href="/admin"
          className="group flex flex-col justify-between bg-black p-6 text-white transition hover:bg-[#1A1A1A]"
        >
          <div className="flex items-center justify-between">
            <Lock className="h-4 w-4 text-[#FFDB7D]" aria-hidden="true" />
            <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C6C6C6]">
              Conservation
            </span>
          </div>
          <div className="pt-3">
            <p className="font-louvre-serif text-2xl text-white group-hover:text-[#FFDB7D]">
              Espace Administrateur →
            </p>
            <p className="mt-1 text-xs font-light text-[#C6C6C6]">
              Ajouter des documents RAG &amp; œuvres
            </p>
          </div>
        </Link>
      </section>

      {/* Passerelle vers les 3 Ateliers IA */}
      <section className="space-y-5">
        <div className="border-b border-[#E5E5E5] pb-3">
          <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5A5A5A]">
            Outils d&apos;étude &amp; d&apos;intelligence artificielle
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/docagent"
            className="group border border-[#E5E5E5] bg-white p-6 transition hover:border-black"
          >
            <Bot className="h-5 w-5 text-[#007A7C]" aria-hidden="true" />
            <h3 className="font-louvre-serif mt-4 text-2xl text-black group-hover:text-[#007A7C]">
              DocAgent Multi-Agents →
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A]">
              Restaurez un document brut avec 4 agents spécialisés, diff avant
              validation et publication directe en base.
            </p>
          </Link>

          <Link
            href="/info-intox"
            className="group border border-[#E5E5E5] bg-white p-6 transition hover:border-black"
          >
            <ShieldAlert className="h-5 w-5 text-[#007A7C]" aria-hidden="true" />
            <h3 className="font-louvre-serif mt-4 text-2xl text-black group-hover:text-[#007A7C]">
              Info ou Intox ? (Maths + IA) →
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A]">
              Estimez la fiabilité d&apos;une archive via 5 critères pondérés,
              marge d&apos;incertitude et corroboration RAG.
            </p>
          </Link>

          <Link
            href="/mcp"
            className="group border border-[#E5E5E5] bg-white p-6 transition hover:border-black"
          >
            <Cpu className="h-5 w-5 text-[#007A7C]" aria-hidden="true" />
            <h3 className="font-louvre-serif mt-4 text-2xl text-black group-hover:text-[#007A7C]">
              Serveur MCP (/api/mcp) →
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A]">
              Branchez Claude ou Cursor directement sur le RAG, Info/Intox,
              DocAgent et la publication sécurisée.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
