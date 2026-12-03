"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  FileText,
  Lock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import ExhibitImage from "@/components/ExhibitImage";
import { getYearCapsule, TIMELINE_YEARS } from "@/lib/timeline-years";
import type { Exhibit, MuseumDocument } from "@/lib/types";

export default function ExplorePage() {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [documents, setDocuments] = useState<MuseumDocument[]>([]);
  const [selectedHall, setSelectedHall] = useState<string>("Tous les pôles");
  const [activeYear, setActiveYear] = useState<number>(2006);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const [journalIds, setJournalIds] = useState<string[]>([]);
  const [showJournal, setShowJournal] = useState(false);

  const [ragQuery, setRagQuery] = useState("");
  const [ragAnswer, setRagAnswer] = useState<string | null>(null);
  const [ragSources, setRagSources] = useState<Exhibit[]>([]);
  const [ragDocSources, setRagDocSources] = useState<MuseumDocument[]>([]);
  const [ragLoading, setRagLoading] = useState(false);

  const stageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const y = Number(params.get("year"));
      if (y >= 2006 && y <= 2046) setActiveYear(y);

      try {
        const saved = JSON.parse(
          window.localStorage.getItem("musee-journal-ids") || "[]"
        );
        if (Array.isArray(saved)) setJournalIds(saved);
      } catch {
        // ignore
      }
    }

    void Promise.all([
      fetch("/api/exhibits").then((r) => r.json()),
      fetch("/api/admin/documents").then((r) => r.json()),
    ]).then(([exData, docData]) => {
      const list: Exhibit[] = (exData.exhibits ?? []).sort(
        (a: Exhibit, b: Exhibit) => a.year - b.year
      );
      setExhibits(list);
      setDocuments(docData.documents ?? []);
    });
  }, []);

  function toggleJournal(id: string) {
    setJournalIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      if (typeof window !== "undefined") {
        window.localStorage.setItem("musee-journal-ids", JSON.stringify(next));
      }
      return next;
    });
  }

  const hallsSummary = useMemo(() => {
    const map = new Map<
      string,
      { name: string; count: number; minYear: number; maxYear: number; sample: Exhibit }
    >();
    for (const ex of exhibits) {
      const cur = map.get(ex.hall);
      if (!cur) {
        map.set(ex.hall, {
          name: ex.hall,
          count: 1,
          minYear: ex.year,
          maxYear: ex.year,
          sample: ex,
        });
      } else {
        cur.count += 1;
        cur.minYear = Math.min(cur.minYear, ex.year);
        cur.maxYear = Math.max(cur.maxYear, ex.year);
      }
    }
    return Array.from(map.values());
  }, [exhibits]);

  const exhibitsByYear = useMemo(() => {
    const map = new Map<number, Exhibit[]>();
    for (const ex of exhibits) {
      const list = map.get(ex.year) ?? [];
      list.push(ex);
      map.set(ex.year, list);
    }
    return map;
  }, [exhibits]);

  const goToYear = useCallback(
    (target: number, scroll = false) => {
      const clamped = Math.min(2046, Math.max(2006, Math.round(target)));
      setDirection((prev) =>
        clamped > activeYear ? "next" : clamped < activeYear ? "prev" : prev
      );
      setActiveYear(clamped);
      if (scroll && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [activeYear]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToYear(activeYear + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToYear(activeYear - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeYear, goToYear]);

  async function handleAskRag(e: React.FormEvent, preset?: string) {
    e.preventDefault();
    const q = (preset ?? ragQuery).trim();
    if (!q) return;
    setRagLoading(true);
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setRagAnswer(data.answer ?? null);
      setRagSources(data.sources ?? []);
      setRagDocSources(data.documentSources ?? []);
    } finally {
      setRagLoading(false);
    }
  }

  const filteredExhibits = useMemo(() => {
    if (selectedHall === "Tous les pôles") return exhibits;
    return exhibits.filter((e) => e.hall === selectedHall);
  }, [exhibits, selectedHall]);

  const currentYearExhibit = exhibitsByYear.get(activeYear)?.[0] ?? null;
  const capsule = getYearCapsule(activeYear);
  const journalExhibits = exhibits.filter((e) => journalIds.includes(e.id));

  return (
    <div className="space-y-14">
      {/* En-tête Exploration Libre + Carnet de Visite */}
      <section className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E5E5] pb-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="font-louvre-label inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A] hover:text-black"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Entrée principale
            </Link>
            <span className="text-[#C6C6C6]" aria-hidden="true">|</span>
            <span className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
              Mode Exploration Libre
            </span>
          </div>
          <h1 className="font-louvre-serif text-3xl font-normal text-black md:text-5xl">
            Index spatial, Frise 41 ans &amp; Recherche RAG
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowJournal((v) => !v)}
          className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-black bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Mon Carnet
          <span className="rounded-full bg-[#007A7C] px-2 py-0.5 text-[10px] text-white">
            {journalIds.length}
          </span>
        </button>
      </section>

      {/* Carnet de visite */}
      {showJournal && (
        <section className="border border-black bg-[#F6F6F6] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 className="font-louvre-serif text-2xl text-black">
              Mon Carnet de visite ({journalExhibits.length} œuvre(s))
            </h2>
            <button
              type="button"
              onClick={() => setShowJournal(false)}
              className="text-[#5A5A5A] hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {journalExhibits.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {journalExhibits.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center gap-3 border border-[#E5E5E5] bg-white p-3"
                >
                  <div className="w-20 shrink-0">
                    <ExhibitImage exhibit={ex} aspectClassName="aspect-[16/10]" />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="font-louvre-serif text-sm font-semibold text-[#007A7C]">
                      {ex.year}
                    </p>
                    <p className="truncate font-medium text-black">
                      {ex.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleJournal(ex.id)}
                    aria-label="Retirer du carnet"
                    className="text-[#707070] hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#5A5A5A]">
              Cliquez sur « Carnet » sur une œuvre pour l&apos;ajouter à votre
              carnet de visite.
            </p>
          )}
        </section>
      )}

      {/* Recherche Sémantique RAG */}
      <section className="border border-[#E5E5E5] bg-[#F6F6F6] p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-louvre-serif text-2xl text-black">
            <Search className="h-5 w-5 text-[#007A7C]" aria-hidden="true" />
            Recherche Sémantique RAG (Œuvres &amp; {documents.length} Archives Admin)
          </h2>
          <Link
            href="/admin"
            className="font-louvre-label inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#007A7C] hover:underline"
          >
            <Lock className="h-3 w-3" />
            Enrichir le corpus (Admin)
          </Link>
        </div>

        <form
          onSubmit={(e) => void handleAskRag(e)}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={ragQuery}
            onChange={(e) => setRagQuery(e.target.value)}
            placeholder="Posez une question ou cherchez un thème (ex. villes résilientes, protéines, énergie)…"
            className="flex-1 border border-[#C6C6C6] bg-white px-4 py-3 text-sm text-black placeholder-[#707070] focus:border-black focus:outline-none"
          />
          <button
            type="submit"
            disabled={ragLoading}
            className="font-louvre-label rounded-full bg-black px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#007A7C] disabled:opacity-50"
          >
            {ragLoading ? "Recherche…" : "Interroger le RAG"}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5A5A5A]">
          <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.16em]">
            Suggestions :
          </span>
          {[
            "Eau et océans",
            "Villes résilientes & mycélium",
            "Génome et protéines",
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setRagQuery(preset);
                void handleAskRag(
                  { preventDefault() {} } as React.FormEvent,
                  preset
                );
              }}
              className="underline decoration-[#C6C6C6] underline-offset-4 transition hover:text-black hover:decoration-black"
            >
              {preset}
            </button>
          ))}
        </div>

        {ragAnswer && (
          <div className="space-y-5 border border-[#E5E5E5] bg-white p-6">
            <p className="whitespace-pre-line text-sm leading-relaxed text-[#1A1A1A]">
              {ragAnswer}
            </p>
            {ragDocSources.length > 0 && (
              <div className="space-y-2 border-t border-[#E5E5E5] pt-4">
                <p className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#007A7C]">
                  Archives documentaires Admin utilisées :
                </p>
                <div className="flex flex-wrap gap-2">
                  {ragDocSources.map((d) => (
                    <span
                      key={d.id}
                      className="inline-flex items-center gap-1.5 border border-[#E5E5E5] bg-[#F6F6F6] px-3 py-1 text-xs text-[#1A1A1A]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#007A7C]" />
                      {d.title} ({d.year})
                    </span>
                  ))}
                </div>
              </div>
            )}
            {ragSources.length > 0 && (
              <div className="grid gap-4 pt-1 sm:grid-cols-2 lg:grid-cols-4">
                {ragSources.map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => goToYear(src.year, true)}
                    className="group border border-[#E5E5E5] bg-[#F6F6F6] text-left transition hover:border-black"
                  >
                    <ExhibitImage exhibit={src} aspectClassName="aspect-[16/10]" />
                    <div className="p-3.5 text-xs">
                      <p className="font-louvre-serif text-base font-semibold text-[#007A7C]">
                        {src.year}
                        {typeof src.similarity === "number"
                          ? ` · ${Math.round(src.similarity * 100)}%`
                          : ""}
                      </p>
                      <p className="font-louvre-serif mt-0.5 line-clamp-2 text-sm text-black">
                        {src.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Frise Chronologique Continue 41 Années (2006 → 2046) */}
      <section ref={stageRef} className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
              Frise continue 41 années · {capsule.eraLabel}
            </p>
            <h2 className="font-louvre-serif text-3xl text-black">
              Traversée année par année ({activeYear})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeYear <= 2006}
              onClick={() => goToYear(activeYear - 1)}
              className="font-louvre-label inline-flex items-center gap-1.5 rounded-full border border-[#C6C6C6] bg-white px-4 py-1.5 text-xs font-semibold text-black hover:border-black disabled:opacity-30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {activeYear > 2006 ? activeYear - 1 : 2006}
            </button>
            <button
              type="button"
              disabled={activeYear >= 2046}
              onClick={() => goToYear(activeYear + 1)}
              className="font-louvre-label inline-flex items-center gap-1.5 rounded-full border border-[#C6C6C6] bg-white px-4 py-1.5 text-xs font-semibold text-black hover:border-black disabled:opacity-30"
            >
              {activeYear < 2046 ? activeYear + 1 : 2046}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Scène de l'année */}
        <div
          key={activeYear}
          className={`border border-[#E5E5E5] bg-white ${
            direction === "next" ? "animate-year-next" : "animate-year-prev"
          }`}
        >
          {currentYearExhibit ? (
            <div className="grid lg:grid-cols-12">
              <div className="group lg:col-span-6">
                <ExhibitImage
                  exhibit={currentYearExhibit}
                  aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[360px]"
                  priority
                />
              </div>
              <div className="flex flex-col justify-between p-7 md:p-9 lg:col-span-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#007A7C]">
                      {currentYearExhibit.year} · {currentYearExhibit.hall}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleJournal(currentYearExhibit.id)}
                      className="font-louvre-label inline-flex items-center gap-1.5 rounded-full border border-[#C6C6C6] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] hover:border-black"
                    >
                      {journalIds.includes(currentYearExhibit.id) ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5 text-[#007A7C]" />
                          Dans mon carnet
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          Épingler
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="font-louvre-serif text-3xl font-normal text-black">
                    {currentYearExhibit.title}
                  </h3>
                  <p className="text-xs font-medium text-[#5A5A5A]">
                    {currentYearExhibit.inventor}
                  </p>
                  <p className="text-sm leading-relaxed text-[#1A1A1A]">
                    {currentYearExhibit.summary}
                  </p>
                  <p className="text-xs font-light leading-relaxed text-[#5A5A5A]">
                    {currentYearExhibit.details}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#E5E5E5] pt-3 text-xs italic text-[#5A5A5A]">
                  {capsule.context}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between bg-[#F6F6F6] p-8 md:p-12 space-y-6">
              <div className="space-y-2">
                <p className="font-louvre-serif text-7xl font-normal leading-none text-black tabular-nums">
                  {activeYear}
                </p>
                <p className="font-louvre-serif max-w-2xl text-2xl text-[#1A1A1A]">
                  {capsule.context}
                </p>
                <p className="text-xs text-[#5A5A5A]">
                  Aucune œuvre photographiée n&apos;est encore cataloguée pour{" "}
                  {activeYear}. Un administrateur ou DocAgent peut restaurer
                  cette archive.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/admin"
                  className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#007A7C]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Ajouter via Admin
                </Link>
                <Link
                  href="/docagent"
                  className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-black bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black hover:bg-black hover:text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Restaurer via DocAgent
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Règle chronologique 41 crans */}
        <div className="border border-[#E5E5E5] bg-[#F6F6F6] p-5 space-y-3">
          <input
            type="range"
            min={2006}
            max={2046}
            step={1}
            value={activeYear}
            onChange={(e) => goToYear(Number(e.target.value))}
            aria-label="Curseur chronologique 2006 à 2046"
            className="h-1.5 w-full cursor-pointer appearance-none bg-[#C6C6C6] accent-[#007A7C]"
          />
          <div
            className="grid gap-0.5"
            style={{ gridTemplateColumns: "repeat(41, minmax(0, 1fr))" }}
          >
            {TIMELINE_YEARS.map((y) => {
              const has = exhibitsByYear.has(y);
              const active = y === activeYear;
              return (
                <button
                  key={y}
                  type="button"
                  title={
                    has ? `${y} — ${exhibitsByYear.get(y)?.[0]?.title}` : `${y}`
                  }
                  onClick={() => goToYear(y)}
                  className="flex flex-col items-center py-1"
                >
                  <span
                    className={`block transition-all ${
                      active
                        ? "h-5 w-1 bg-black"
                        : has
                          ? "h-3.5 w-1 bg-[#007A7C] hover:bg-black"
                          : "h-2 w-px bg-[#C6C6C6] hover:bg-black"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex justify-between font-louvre-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A]">
            <span>2006</span>
            <span>● Années exposées ({exhibitsByYear.size}) · Touches ← →</span>
            <span>2046</span>
          </div>
        </div>
      </section>

      {/* Index Spatial des Pôles / Galeries */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E5E5E5] pb-3">
          <div>
            <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
              Index des galeries
            </p>
            <h2 className="font-louvre-serif text-3xl text-black">
              Sélectionnez une zone à explorer
            </h2>
          </div>
          {selectedHall !== "Tous les pôles" && (
            <button
              type="button"
              onClick={() => setSelectedHall("Tous les pôles")}
              className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#007A7C] hover:underline"
            >
              Afficher toutes les zones →
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {hallsSummary.map((h) => {
            const active = selectedHall === h.name;
            return (
              <button
                key={h.name}
                type="button"
                onClick={() =>
                  setSelectedHall(active ? "Tous les pôles" : h.name)
                }
                className={`group overflow-hidden border text-left transition ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-[#E5E5E5] bg-white text-black hover:border-black"
                }`}
              >
                <ExhibitImage
                  exhibit={h.sample}
                  aspectClassName="aspect-[16/9]"
                  overlayGradient
                />
                <div className="p-3.5 space-y-1">
                  <p
                    className={`font-louvre-label text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      active ? "text-[#FFDB7D]" : "text-[#007A7C]"
                    }`}
                  >
                    {h.minYear}–{h.maxYear} · {h.count} œuvre(s)
                  </p>
                  <p className="font-louvre-serif text-base leading-snug">
                    {h.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Galerie Photographique */}
      <section className="space-y-5">
        <h2 className="font-louvre-serif text-3xl text-black">
          {selectedHall} ({filteredExhibits.length} œuvres)
        </h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExhibits.map((ex) => {
            const saved = journalIds.includes(ex.id);
            return (
              <article
                key={ex.id}
                className="group flex flex-col justify-between border border-[#E5E5E5] bg-white transition hover:border-black"
              >
                <div
                  className="cursor-pointer"
                  onClick={() => goToYear(ex.year, true)}
                >
                  <ExhibitImage exhibit={ex} aspectClassName="aspect-[16/10]" />
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-louvre-serif text-lg font-semibold text-[#007A7C]">
                        {ex.year}
                      </span>
                      <span className="font-louvre-label text-[10px] uppercase tracking-[0.12em] text-[#5A5A5A]">
                        {ex.hall}
                      </span>
                    </div>
                    <h3 className="font-louvre-serif text-xl font-normal leading-snug text-black group-hover:text-[#007A7C]">
                      {ex.title}
                    </h3>
                    <p className="line-clamp-2 text-xs font-light leading-relaxed text-[#5A5A5A]">
                      {ex.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E5E5E5] px-5 py-3 text-xs">
                  <button
                    type="button"
                    onClick={() => goToYear(ex.year, true)}
                    className="font-louvre-label text-[10px] font-semibold uppercase tracking-[0.14em] text-black hover:text-[#007A7C]"
                  >
                    Ouvrir sur la frise →
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleJournal(ex.id)}
                    className="font-louvre-label inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A5A5A] hover:text-black"
                  >
                    {saved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5 text-[#007A7C]" />
                        Épinglé
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        Carnet
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
