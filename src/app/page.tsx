"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import ExhibitImage from "@/components/ExhibitImage";
import { getYearCapsule, TIMELINE_YEARS } from "@/lib/timeline-years";
import type { Exhibit } from "@/lib/types";

const DOMAINS = [
  "IA & Sciences",
  "Climat & Énergie",
  "Santé & Vivant",
  "Concours Lépine & Hasards Heureux",
  "Accessibilité & Lien Social",
];

const QUICK_DECADE_MARKS = [2006, 2012, 2017, 2022, 2026, 2031, 2039, 2046];

export default function HomePage() {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [storageMode, setStorageMode] = useState<"supabase" | "memory" | "loading">("loading");
  const [activeYear, setActiveYear] = useState<number>(2006);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [expandedNotice, setExpandedNotice] = useState<boolean>(false);

  // RAG visual search state
  const [ragQuestion, setRagQuestion] = useState("");
  const [ragAnswer, setRagAnswer] = useState<string | null>(null);
  const [ragSources, setRagSources] = useState<Exhibit[]>([]);
  const [ragBackend, setRagBackend] = useState<string | null>(null);
  const [ragLoading, setRagLoading] = useState(false);

  // Add memory modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newYear, setNewYear] = useState(2026);
  const [newHall, setNewHall] = useState("IA & Sciences");
  const [newInventor, setNewInventor] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newDetails, setNewDetails] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const stageRef = useRef<HTMLElement | null>(null);

  const loadCatalog = useCallback(async () => {
    const res = await fetch("/api/exhibits");
    const data = await res.json();
    const list: Exhibit[] = (data.exhibits ?? []).sort(
      (a: Exhibit, b: Exhibit) => a.year - b.year
    );
    setExhibits(list);
    if (data.storageMode) setStorageMode(data.storageMode);
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  const exhibitsByYear = useMemo(() => {
    const map = new Map<number, Exhibit[]>();
    for (const ex of exhibits) {
      const bucket = map.get(ex.year) ?? [];
      bucket.push(ex);
      map.set(ex.year, bucket);
    }
    return map;
  }, [exhibits]);

  const populatedYears = useMemo(
    () => Array.from(exhibitsByYear.keys()).sort((a, b) => a - b),
    [exhibitsByYear]
  );

  const goToYear = useCallback(
    (targetYear: number, scrollToStage = false) => {
      const clamped = Math.min(2046, Math.max(2006, Math.round(targetYear)));
      setDirection((prev) =>
        clamped > activeYear ? "next" : clamped < activeYear ? "prev" : prev
      );
      setActiveYear(clamped);
      setActiveSlideIndex(0);
      setExpandedNotice(false);
      if (scrollToStage && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [activeYear]
  );

  // Navigation clavier ← → année par année
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (showAddModal) {
        if (e.key === "Escape") setShowAddModal(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToYear(activeYear + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToYear(activeYear - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeYear, goToYear, showAddModal]);

  const currentYearExhibits = exhibitsByYear.get(activeYear) ?? [];
  const currentExhibit =
    currentYearExhibits[activeSlideIndex] ?? currentYearExhibits[0] ?? null;
  const capsule = getYearCapsule(activeYear);

  const prevPopulatedYear = useMemo(() => {
    for (let i = populatedYears.length - 1; i >= 0; i--) {
      if (populatedYears[i] < activeYear) return populatedYears[i];
    }
    return null;
  }, [populatedYears, activeYear]);

  const nextPopulatedYear = useMemo(() => {
    for (let i = 0; i < populatedYears.length; i++) {
      if (populatedYears[i] > activeYear) return populatedYears[i];
    }
    return null;
  }, [populatedYears, activeYear]);

  async function handleAskRag(e: React.FormEvent, overrideQuestion?: string) {
    e.preventDefault();
    const q = (overrideQuestion ?? ragQuestion).trim();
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
      setRagBackend(data.backend ?? null);
    } finally {
      setRagLoading(false);
    }
  }

  function openAddModalForYear(year: number) {
    setNewYear(year);
    setSaveMsg(null);
    setShowAddModal(true);
  }

  async function handleCreateExhibit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch("/api/exhibits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          year: Number(newYear),
          hall: newHall,
          inventor: newInventor,
          summary: newSummary,
          details: newDetails,
          image_url: newImageUrl.trim() || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setSaveMsg(err.error ?? "Veuillez vérifier les champs saisis.");
        return;
      }
      const target = Number(newYear);
      setNewTitle("");
      setNewInventor("");
      setNewSummary("");
      setNewDetails("");
      setNewImageUrl("");
      setShowAddModal(false);
      await loadCatalog();
      goToYear(target, true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-16">
      {/* En-tête éditorial sobre */}
      <section className="grid gap-8 border-b border-[#E3DDD2] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C5952]">
            <span>Exposition Permanente &amp; Souvenirs</span>
            <span aria-hidden="true">·</span>
            <span>
              {storageMode === "supabase"
                ? "Supabase pgvector"
                : "Catalogue Local"}
            </span>
          </div>
          <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#141413] md:text-5xl">
            Le Musée des Réussites de l&apos;Humanité
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[#5C5952] md:text-base">
            Quarante années d&apos;inventions, de découvertes scientifiques et
            de hasards heureux, des archives avérées de 2006 aux souvenirs
            rapportés de 2046.
          </p>
        </div>

        {/* Recherche sémantique RAG compacte */}
        <div className="lg:col-span-5 space-y-2.5">
          <form
            onSubmit={(e) => void handleAskRag(e)}
            className="flex border border-[#D4CEC2] bg-white transition focus-within:border-[#1B3B6F]"
          >
            <label htmlFor="rag-search" className="sr-only">
              Rechercher dans les archives du musée par RAG
            </label>
            <div className="flex items-center pl-3.5 text-[#5C5952]">
              <Search className="h-4 w-4" aria-hidden="true" />
            </div>
            <input
              id="rag-search"
              type="text"
              value={ragQuestion}
              onChange={(e) => setRagQuestion(e.target.value)}
              placeholder="Explorer par sujet (ex. océans, énergie, génome)…"
              className="w-full bg-transparent px-3 py-3 text-sm text-[#141413] placeholder-[#8C877D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={ragLoading}
              className="bg-[#1B3B6F] px-4 py-3 text-xs font-medium tracking-wide text-white transition hover:bg-[#132C54] disabled:opacity-50"
            >
              {ragLoading ? "…" : "Chercher"}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5952]">
            <span>Pistes :</span>
            {[
              "Eau et océans",
              "Biologie et protéines",
              "Énergie solaire et stockage",
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setRagQuestion(preset);
                  void handleAskRag(
                    { preventDefault() {} } as React.FormEvent,
                    preset
                  );
                }}
                className="underline decoration-[#D4CEC2] underline-offset-4 transition hover:text-[#1B3B6F] hover:decoration-[#1B3B6F]"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Résultats RAG affichés en Galerie Visuelle */}
      {ragAnswer && (
        <section
          aria-label="Résultats de recherche sémantique RAG"
          className="border border-[#E3DDD2] bg-white p-6 md:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3DDD2] pb-4">
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1B3B6F]">
                Guide Conservateur · Recherche RAG{" "}
                {ragBackend ? `(${ragBackend})` : ""}
              </p>
              <p className="max-w-3xl whitespace-pre-line text-sm leading-relaxed text-[#141413]">
                {ragAnswer}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setRagAnswer(null);
                setRagSources([]);
              }}
              aria-label="Fermer les résultats de recherche"
              className="p-1.5 text-[#5C5952] transition hover:text-[#141413]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {ragSources.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ragSources.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => goToYear(src.year, true)}
                  className="group text-left border border-[#E3DDD2] bg-[#FAF8F4] transition hover:border-[#1B3B6F]"
                >
                  <ExhibitImage exhibit={src} aspectClassName="aspect-[16/10]" />
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#5C5952]">
                      <span className="font-serif text-base font-semibold text-[#1B3B6F] tabular-nums">
                        {src.year}
                      </span>
                      {typeof src.similarity === "number" && (
                        <span className="font-mono text-[11px]">
                          {Math.round(src.similarity * 100)} %
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-sm font-medium leading-snug text-[#141413] group-hover:text-[#1B3B6F]">
                      {src.title}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#5C5952]">
                      {src.summary}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Scène Chronologique Principale (2006 → 2046) */}
      <section
        ref={stageRef}
        aria-label="Traversée chronologique 2006 à 2046"
        className="scroll-mt-24 space-y-6"
      >
        {/* Barre de contrôle temporelle supérieure */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1B3B6F]">
              {capsule.eraLabel}
            </span>
            <span className="font-mono text-xs text-[#5C5952] tabular-nums">
              Étape {activeYear - 2005} / 41
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => goToYear(activeYear - 1)}
              disabled={activeYear <= 2006}
              aria-label="Année précédente"
              className="inline-flex items-center gap-1.5 border border-[#D4CEC2] bg-white px-3.5 py-2 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F] disabled:opacity-35"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {activeYear > 2006 ? activeYear - 1 : "2006"}
            </button>
            <button
              type="button"
              onClick={() => goToYear(activeYear + 1)}
              disabled={activeYear >= 2046}
              aria-label="Année suivante"
              className="inline-flex items-center gap-1.5 border border-[#D4CEC2] bg-white px-3.5 py-2 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F] disabled:opacity-35"
            >
              {activeYear < 2046 ? activeYear + 1 : "2046"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="hidden pl-2 text-[11px] text-[#8C877D] md:inline">
              Touches ← →
            </span>
          </div>
        </div>

        {/* Scène animée de l'année active */}
        <div
          key={`${activeYear}-${activeSlideIndex}`}
          className={`border border-[#E3DDD2] bg-white shadow-[0_12px_40px_-24px_rgba(20,20,19,0.18)] ${
            direction === "next" ? "animate-year-next" : "animate-year-prev"
          }`}
        >
          {currentExhibit ? (
            <div className="grid lg:grid-cols-12">
              {/* Visuel plein cadre */}
              <div className="group relative lg:col-span-7 bg-[#ECE7DC]">
                <ExhibitImage
                  exhibit={currentExhibit}
                  aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[430px]"
                  priority
                />
                <div className="pointer-events-none absolute top-5 left-5 bg-[#FAF8F4]/92 px-3.5 py-1.5 backdrop-blur-sm border border-[#E3DDD2]">
                  <span className="font-serif text-2xl font-semibold tracking-tight text-[#141413] tabular-nums">
                    {currentExhibit.year}
                  </span>
                </div>
              </div>

              {/* Cartel muséal éditorial */}
              <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#5C5952]">{currentExhibit.hall}</span>
                    <span
                      className={
                        currentExhibit.trust_status === "verified"
                          ? "font-semibold text-[#2D6A4F]"
                          : "font-semibold text-[#9A6700]"
                      }
                    >
                      {currentExhibit.trust_status === "verified"
                        ? "Archive vérifiée"
                        : "Souvenir 2046"}
                    </span>
                  </div>

                  {currentYearExhibits.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {currentYearExhibits.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveSlideIndex(idx)}
                          className={`px-2.5 py-1 text-[11px] border transition ${
                            idx === activeSlideIndex
                              ? "border-[#1B3B6F] bg-[#1B3B6F] text-white"
                              : "border-[#E3DDD2] text-[#5C5952] hover:border-[#141413]"
                          }`}
                        >
                          Œuvre {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}

                  <div>
                    <p className="font-serif text-5xl font-light leading-none tracking-tight text-[#1B3B6F]/20 tabular-nums">
                      {currentExhibit.year}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#141413] md:text-[28px]">
                      {currentExhibit.title}
                    </h2>
                    <p className="mt-2 text-xs text-[#5C5952]">
                      {currentExhibit.inventor}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#2C2B28]">
                    {currentExhibit.summary}
                  </p>

                  {/* Notice dépliable pour garder une lecture aérée */}
                  <div className="border-t border-[#E3DDD2] pt-4">
                    <button
                      type="button"
                      onClick={() => setExpandedNotice((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B3B6F] hover:underline"
                    >
                      {expandedNotice ? (
                        <>
                          Masquer la notice complète
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Lire la notice complète
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    {expandedNotice && (
                      <div className="mt-3 space-y-3 text-xs leading-relaxed text-[#5C5952]">
                        <p>{currentExhibit.details}</p>
                        {currentExhibit.source_url && (
                          <a
                            href={currentExhibit.source_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B6F] hover:underline"
                          >
                            Consulter la référence
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Pied de cartel : repère d'époque + navigation vers prochaine œuvre */}
                <div className="mt-8 space-y-4 border-t border-[#E3DDD2] pt-4">
                  <p className="text-xs italic leading-relaxed text-[#5C5952]">
                    {capsule.context}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      disabled={prevPopulatedYear === null}
                      onClick={() =>
                        prevPopulatedYear !== null && goToYear(prevPopulatedYear)
                      }
                      className="font-medium text-[#5C5952] transition hover:text-[#1B3B6F] disabled:opacity-30"
                    >
                      ← Œuvre {prevPopulatedYear ?? ""}
                    </button>
                    <button
                      type="button"
                      disabled={nextPopulatedYear === null}
                      onClick={() =>
                        nextPopulatedYear !== null && goToYear(nextPopulatedYear)
                      }
                      className="font-medium text-[#1B3B6F] transition hover:underline disabled:opacity-30"
                    >
                      Œuvre {nextPopulatedYear ?? ""} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Année intermédiaire : traversée éditoriale & invitation à restaurer un souvenir */
            <div className="flex min-h-[380px] flex-col justify-between bg-[#FAF8F4]/70 p-8 md:p-14">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#5C5952]">
                <span>{capsule.eraLabel}</span>
                <span>Mémoire en attente d&apos;archive</span>
              </div>

              <div className="my-8 max-w-2xl space-y-4">
                <p className="font-serif text-7xl font-light leading-none tracking-tight text-[#141413] tabular-nums md:text-8xl">
                  {activeYear}
                </p>
                <p className="font-serif text-xl leading-relaxed text-[#2C2B28] md:text-2xl">
                  {capsule.context}
                </p>
                <p className="text-sm text-[#5C5952]">
                  Aucune œuvre permanente n&apos;est encore cataloguée pour{" "}
                  <strong className="font-medium text-[#141413]">
                    {activeYear}
                  </strong>
                  . Ajoutez une réussite de cette année ou restaurez un souvenir
                  fragmentaire via DocAgent.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DDD2] pt-6">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openAddModalForYear(activeYear)}
                    className="inline-flex items-center gap-2 bg-[#1B3B6F] px-5 py-2.5 text-xs font-medium tracking-wide text-white transition hover:bg-[#132C54]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Exposer un souvenir de {activeYear}
                  </button>
                  <Link
                    href="/docagent"
                    className="inline-flex items-center gap-2 border border-[#D4CEC2] bg-white px-4 py-2.5 text-xs font-medium text-[#141413] transition hover:border-[#1B3B6F] hover:text-[#1B3B6F]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Restaurer avec DocAgent
                  </Link>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  {prevPopulatedYear !== null && (
                    <button
                      type="button"
                      onClick={() => goToYear(prevPopulatedYear)}
                      className="text-[#5C5952] hover:text-[#1B3B6F]"
                    >
                      ← {prevPopulatedYear}
                    </button>
                  )}
                  {nextPopulatedYear !== null && (
                    <button
                      type="button"
                      onClick={() => goToYear(nextPopulatedYear)}
                      className="font-medium text-[#1B3B6F] hover:underline"
                    >
                      Prochaine œuvre ({nextPopulatedYear}) →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Règle Chronologique Continue (41 graduations 2006 → 2046) */}
        <div
          className="border border-[#E3DDD2] bg-[#F2EFE8]/70 px-5 py-5 md:px-7"
          onWheel={(e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
              goToYear(activeYear + (e.deltaX > 0 ? 1 : -1));
            }
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
            <span className="font-medium text-[#141413]">
              Frise chronologique continue ·{" "}
              <span className="font-serif text-base text-[#1B3B6F] tabular-nums">
                {activeYear}
              </span>
            </span>
            <div className="flex flex-wrap gap-2">
              {QUICK_DECADE_MARKS.map((mark) => (
                <button
                  key={mark}
                  type="button"
                  onClick={() => goToYear(mark)}
                  className={`font-mono text-[11px] tabular-nums transition ${
                    activeYear === mark
                      ? "font-bold text-[#1B3B6F] underline underline-offset-4"
                      : "text-[#5C5952] hover:text-[#141413]"
                  }`}
                >
                  {mark}
                </button>
              ))}
            </div>
          </div>

          {/* Slider fluide 2006..2046 */}
          <input
            type="range"
            min={2006}
            max={2046}
            step={1}
            value={activeYear}
            onChange={(e) => goToYear(Number(e.target.value))}
            aria-label="Curseur chronologique de 2006 à 2046"
            className="h-1.5 w-full cursor-pointer appearance-none bg-[#D9D2C5] accent-[#1B3B6F]"
          />

          {/* 41 crans cliquables */}
          <div
            className="mt-3 grid gap-0.5"
            style={{ gridTemplateColumns: "repeat(41, minmax(0, 1fr))" }}
          >
            {TIMELINE_YEARS.map((y) => {
              const hasExhibit = exhibitsByYear.has(y);
              const isActive = y === activeYear;
              const firstTitle = exhibitsByYear.get(y)?.[0]?.title;
              return (
                <button
                  key={y}
                  type="button"
                  title={firstTitle ? `${y} — ${firstTitle}` : `${y}`}
                  aria-label={`Aller à l'année ${y}${firstTitle ? ` : ${firstTitle}` : ""}`}
                  onClick={() => goToYear(y)}
                  className="group flex flex-col items-center py-1 focus:outline-none"
                >
                  <span
                    className={`block transition-all ${
                      isActive
                        ? "h-5 w-1 bg-[#1B3B6F]"
                        : hasExhibit
                          ? "h-3.5 w-1 bg-[#1B3B6F]/55 group-hover:bg-[#1B3B6F]"
                          : "h-2 w-px bg-[#B8B0A2] group-hover:bg-[#141413]"
                    }`}
                  />
                  {hasExhibit && (
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#1B3B6F]" : "bg-[#1B3B6F]/45"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-[#5C5952]">
            <span>2006 · Archives réelles</span>
            <span>● Années exposées ({populatedYears.length})</span>
            <span>2046 · Horizon futur</span>
          </div>
        </div>
      </section>

      {/* Galerie Chronologique Complète (sans cloisonnement rigide) */}
      <section className="space-y-6 border-t border-[#E3DDD2] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C5952]">
              Catalogue complet · {exhibits.length} œuvres
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#141413]">
              Galerie chronologique 2006–2046
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openAddModalForYear(activeYear)}
            className="inline-flex items-center gap-2 border border-[#1B3B6F] px-4 py-2.5 text-xs font-medium text-[#1B3B6F] transition hover:bg-[#1B3B6F] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Ajouter un souvenir au catalogue
          </button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {exhibits.map((ex) => {
            const isSelected = ex.year === activeYear;
            return (
              <article
                key={ex.id}
                onClick={() => goToYear(ex.year, true)}
                className={`group cursor-pointer border bg-white transition ${
                  isSelected
                    ? "border-[#1B3B6F] shadow-[0_10px_30px_-20px_rgba(27,59,111,0.45)]"
                    : "border-[#E3DDD2] hover:border-[#141413]"
                }`}
              >
                <ExhibitImage exhibit={ex} aspectClassName="aspect-[16/10]" />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif text-lg font-semibold text-[#1B3B6F] tabular-nums">
                      {ex.year}
                    </span>
                    <span className="text-[11px] text-[#5C5952]">
                      {ex.trust_status === "verified" ? "Vérifié" : "Souvenir 2046"}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-medium leading-snug text-[#141413] group-hover:text-[#1B3B6F]">
                    {ex.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#5C5952]">
                    {ex.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modal sobre d'ajout d'une œuvre (BDD + RAG) */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl border border-[#E3DDD2] bg-[#FAF8F4] p-6 md:p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#E3DDD2] pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#1B3B6F]">
                  Nouvelle archive · BDD &amp; RAG
                </p>
                <h2
                  id="add-modal-title"
                  className="mt-1 font-serif text-2xl text-[#141413]"
                >
                  Exposer une réussite de l&apos;Humanité
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Fermer la fenêtre"
                className="p-1 text-[#5C5952] hover:text-[#141413]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {saveMsg && (
              <p className="border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                {saveMsg}
              </p>
            )}

            <form onSubmit={handleCreateExhibit} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Titre de la réussite"
                  className="sm:col-span-2 border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
                />
                <input
                  required
                  type="number"
                  min={2006}
                  max={2046}
                  value={newYear}
                  onChange={(e) => setNewYear(Number(e.target.value))}
                  aria-label="Année entre 2006 et 2046"
                  className="border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm font-mono text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={newInventor}
                  onChange={(e) => setNewInventor(e.target.value)}
                  placeholder="Inventeur / collectif"
                  className="border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
                />
                <select
                  value={newHall}
                  onChange={(e) => setNewHall(e.target.value)}
                  className="border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <input
                required
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Résumé court (1 à 2 phrases)"
                className="w-full border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
              />

              <textarea
                required
                rows={3}
                value={newDetails}
                onChange={(e) => setNewDetails(e.target.value)}
                placeholder="Notice détaillée (contexte, impact, source)…"
                className="w-full border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
              />

              <input
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="URL d'image optionnelle (sinon cartel typographique muséal)"
                className="w-full border border-[#D4CEC2] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#1B3B6F] focus:outline-none"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="border border-[#D4CEC2] bg-white px-4 py-2 text-xs font-medium text-[#5C5952] hover:text-[#141413]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#1B3B6F] px-5 py-2 text-xs font-medium text-white hover:bg-[#132C54] disabled:opacity-50"
                >
                  {saving ? "Indexation RAG…" : "Publier dans le Musée"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
