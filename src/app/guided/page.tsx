"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";
import ExhibitImage from "@/components/ExhibitImage";
import { getYearCapsule } from "@/lib/timeline-years";
import type { Exhibit } from "@/lib/types";

const AUTOPLAY_MS = 7000;

export default function GuidedJourneyPage() {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    void fetch("/api/exhibits")
      .then((r) => r.json())
      .then((data) => {
        const list: Exhibit[] = (data.exhibits ?? []).sort(
          (a: Exhibit, b: Exhibit) => a.year - b.year
        );
        setExhibits(list);
      });
  }, []);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (exhibits.length === 0) return;
      const bounded = (nextIdx + exhibits.length) % exhibits.length;
      setDirection(nextIdx >= index ? "next" : "prev");
      setIndex(bounded);
    },
    [exhibits.length, index]
  );

  useEffect(() => {
    if (!isPlaying || exhibits.length <= 1) return;
    const timer = setInterval(() => {
      setDirection("next");
      setIndex((prev) => (prev + 1) % exhibits.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPlaying, exhibits.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(index - 1);
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index]);

  const current = exhibits[index] ?? null;

  if (!current) {
    return (
      <div className="border border-[#E5E5E5] bg-[#F6F6F6] p-12 text-center text-sm text-[#5A5A5A]">
        Initialisation du voyage guidé 2006 → 2046…
      </div>
    );
  }

  const capsule = getYearCapsule(current.year);
  const progressPct = Math.round(((index + 1) / exhibits.length) * 100);

  return (
    <div className="space-y-6">
      {/* Barre supérieure */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="font-louvre-label inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A] transition hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Entrée principale
          </Link>
          <span className="text-[#C6C6C6]" aria-hidden="true">|</span>
          <span className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#007A7C]">
            Voyage Guidé · {String(index + 1).padStart(2, "0")} /{" "}
            {String(exhibits.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className={`font-louvre-label inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
              isPlaying
                ? "bg-[#007A7C] text-white"
                : "border border-black bg-white text-black hover:bg-black hover:text-white"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause auto
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Lecture auto (7s)
              </>
            )}
          </button>

          <Link
            href={`/explore?year=${current.year}`}
            className="font-louvre-label inline-flex items-center gap-1.5 rounded-full border border-[#C6C6C6] bg-[#F6F6F6] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition hover:border-black"
          >
            <Compass className="h-3.5 w-3.5 text-[#007A7C]" aria-hidden="true" />
            Explorer librement
          </Link>
        </div>
      </div>

      {/* Barre de progression fine Louvre */}
      <div className="h-[2px] w-full bg-[#E5E5E5]">
        <div
          className="h-full bg-[#007A7C] transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Scène Galerie Noire (met en valeur nos 17 photographies haute résolution) */}
      <article
        key={current.id}
        className={`overflow-hidden bg-black text-white ${
          direction === "next" ? "animate-year-next" : "animate-year-prev"
        }`}
      >
        <div className="grid lg:grid-cols-12">
          {/* Photo plein cadre */}
          <div className="group relative lg:col-span-7 bg-[#1A1A1A]">
            <ExhibitImage
              exhibit={current}
              aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[480px]"
              priority
              overlayGradient
            />
            <div className="pointer-events-none absolute top-6 left-6 flex items-center gap-2">
              <span className="bg-black/90 px-4 py-1.5 font-louvre-serif text-2xl text-white">
                {current.year}
              </span>
              <span className="bg-[#007A7C] px-3 py-1.5 font-louvre-label text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                {current.trust_status === "verified"
                  ? "Fait documenté"
                  : "Vision 2046"}
              </span>
            </div>
          </div>

          {/* Cartel narratif éditorial */}
          <div className="flex flex-col justify-between p-8 md:p-11 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center justify-between font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C6C6C6]">
                <span>{current.hall}</span>
                <span>{current.era}</span>
              </div>

              <div>
                <p className="font-louvre-serif text-5xl font-normal leading-none text-white/20 tabular-nums">
                  {current.year}
                </p>
                <h1 className="font-louvre-serif mt-2 text-3xl font-normal leading-tight text-white md:text-4xl">
                  {current.title}
                </h1>
                <p className="mt-2 font-louvre-label text-[11px] uppercase tracking-[0.12em] text-[#FFDB7D]">
                  {current.inventor}
                </p>
              </div>

              <p className="text-sm font-normal leading-relaxed text-[#E5E5E5]">
                {current.summary}
              </p>

              <p className="border-t border-white/15 pt-4 text-xs font-light leading-relaxed text-[#C6C6C6]">
                {current.details}
              </p>

              <div className="border-l-2 border-[#007A7C] bg-[#1A1A1A] p-4 text-xs text-[#E5E5E5]">
                <p className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFDB7D]">
                  Repère d&apos;époque ({current.year})
                </p>
                <p className="mt-1 font-light leading-relaxed">{capsule.context}</p>
              </div>

              {current.source_url && (
                <a
                  href={current.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-louvre-label inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1BA39C] hover:underline"
                >
                  Consulter la référence
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/15 pt-5">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Précédent
              </button>

              <span className="hidden font-louvre-label text-[10px] uppercase tracking-widest text-[#707070] sm:inline">
                ← / → · Espace
              </span>

              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-[#007A7C] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#005F61]"
              >
                Suivant
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Bandeau chronologique des étapes */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {exhibits.map((ex, i) => {
          const active = i === index;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => goTo(i)}
              className={`shrink-0 border px-3.5 py-2.5 text-left transition ${
                active
                  ? "border-black bg-black text-white"
                  : "border-[#E5E5E5] bg-[#F6F6F6] text-[#333333] hover:border-black"
              }`}
            >
              <p
                className={`font-louvre-serif text-base font-semibold ${
                  active ? "text-[#FFDB7D]" : "text-[#007A7C]"
                }`}
              >
                {ex.year}
              </p>
              <p className="mt-0.5 max-w-[140px] truncate text-[11px]">
                {ex.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
