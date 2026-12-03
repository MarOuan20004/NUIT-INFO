"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Coins,
  Dices,
  Shuffle,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { CasinoCard, CasinoSession } from "@/lib/types";

function playCasinoTone(kind: "deal" | "win" | "lose", enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = kind === "win" ? "triangle" : "sine";
    osc.frequency.value = kind === "win" ? 660 : kind === "deal" ? 440 : 210;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Audio optional
  }
}

export default function CasinoPage() {
  const [sessionId, setSessionId] = useState("voyageur-2046");
  const [session, setSession] = useState<CasinoSession | null>(null);
  const [card, setCard] = useState<CasinoCard | null>(null);
  const [betAmount, setBetAmount] = useState(25);
  const [soundOn, setSoundOn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<{
    won: boolean;
    message: string;
    revealExplanation: string;
  } | null>(null);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem("musee-casino-sid") ||
          `voyageur-${Math.random().toString(36).slice(2, 8)}`
        : "voyageur-2046";
    if (typeof window !== "undefined") {
      window.localStorage.setItem("musee-casino-sid", stored);
    }
    setSessionId(stored);

    void fetch(`/api/casino?sessionId=${encodeURIComponent(stored)}`)
      .then((r) => r.json())
      .then((data) => {
        setSession(data.session);
        setCard(data.card);
      });
  }, []);

  async function drawCard(useAi: boolean) {
    setLoading(true);
    setOutcome(null);
    playCasinoTone("deal", soundOn);
    try {
      const res = await fetch("/api/casino", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "draw", sessionId, useAi }),
      });
      const data = await res.json();
      setSession(data.session);
      setCard(data.card);
    } finally {
      setLoading(false);
    }
  }

  async function placeBet(guessIsBluff: boolean) {
    if (!card || loading || outcome) return;
    setLoading(true);
    try {
      const res = await fetch("/api/casino", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bet",
          sessionId,
          guessIsBluff,
          betAmount,
          card,
        }),
      });
      const data = await res.json();
      setSession(data.session);
      setOutcome({
        won: Boolean(data.won),
        message: data.message,
        revealExplanation: card.revealExplanation,
      });
      playCasinoTone(data.won ? "win" : "lose", soundOn);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-fuchsia-400/30 bg-gradient-to-br from-[#231036] via-[#13132c] to-[#0b1326] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded-full bg-fuchsia-400/15 px-3 py-1 text-xs font-semibold text-fuchsia-300 border border-fuchsia-400/30">
              Défi CGI « All in sur l&apos;expérience utilisateur » · Zéro argent réel
            </span>
            <h1 className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-white">
              <Dices className="h-6 w-6 text-amber-300" aria-hidden="true" />
              Le Salon des Hasards Heureux : Bluff Temporel &amp; TCG
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              aria-label="Activer ou couper les sons casino"
              className="rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-300 hover:text-white"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-amber-300" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <Link
              href="/salle-qui-nexiste-pas-404"
              className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-400/20"
            >
              Tester la 404 Casino →
            </Link>
          </div>
        </div>

        <p className="mt-2 text-sm text-slate-300">
          L&apos;Obscure IA mélange de vraies réussites (2006–2046) et des
          hallucinations crédibles. Misez vos{" "}
          <strong className="text-amber-300">
            Jetons de Curiosité gratuits
          </strong>{" "}
          avec l&apos;aide du Conseiller probabiliste IA/RAG pour débloquer les
          cartes TCG du Musée !
        </p>

        {session && (
          <div className="mt-4 flex flex-wrap gap-4 text-xs">
            <div className="flex items-center gap-2 rounded-lg bg-slate-950/80 px-4 py-2 border border-amber-400/30">
              <Coins className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>
                Jetons de Curiosité :{" "}
                <strong className="text-base text-amber-300">
                  {session.tokens}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-950/80 px-4 py-2 border border-slate-700">
              <Trophy className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>
                Manches : <strong>{session.wins}V</strong> /{" "}
                <strong>{session.losses}D</strong> · Album TCG :{" "}
                <strong>{session.unlocked_cards.length} carte(s)</strong>
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Table de jeu */}
      {card && (
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border-2 border-amber-400/40 bg-[#111a33] p-6 shadow-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded bg-amber-400/20 px-2.5 py-1 font-bold text-amber-300">
                Carte {card.rarity} · {card.year} · {card.hall}
              </span>
              <span className="text-slate-400">
                Gain : {card.rarity === "Légendaire" ? "x2 (Légendaire !)" : "x1"}
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-white">{card.title}</h2>
            <p className="rounded-xl border border-slate-700 bg-slate-950/80 p-4 text-sm leading-relaxed text-slate-100">
              {card.pitch}
            </p>

            {/* Conseiller IA probabiliste */}
            <div className="rounded-xl border border-sky-400/30 bg-sky-400/5 p-4 text-xs">
              <p className="font-bold text-sky-300">
                Conseiller Probabiliste IA / RAG — Cote d&apos;authenticité estimée :{" "}
                <span className="text-sm text-white">{card.advisorOdds} %</span>
              </p>
              <p className="mt-1 text-slate-300">{card.advisorHint}</p>
            </div>

            {/* Mise + Choix */}
            {!outcome ? (
              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-300">Mise :</span>
                  {[10, 25, 50].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setBetAmount(val)}
                      className={`rounded-lg px-3 py-1.5 font-bold ${
                        betAmount === val
                          ? "bg-amber-400 text-slate-950"
                          : "bg-slate-900 text-slate-200 border border-slate-700"
                      }`}
                    >
                      {val} jetons
                    </button>
                  ))}
                  {session && (
                    <button
                      type="button"
                      onClick={() => setBetAmount(Math.max(10, session.tokens))}
                      className={`rounded-lg px-3 py-1.5 font-bold ${
                        betAmount === session.tokens
                          ? "bg-fuchsia-400 text-slate-950"
                          : "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/40"
                      }`}
                    >
                      ALL-IN ({session.tokens})
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => void placeBet(false)}
                    className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-300 disabled:opacity-50"
                  >
                    C&apos;est une VRAIE réussite !
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => void placeBet(true)}
                    className="rounded-xl bg-rose-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-rose-300 disabled:opacity-50"
                  >
                    BLUFF de l&apos;Obscure IA !
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-4 space-y-3 ${
                  outcome.won
                    ? "border-emerald-400/50 bg-emerald-500/10"
                    : "border-rose-400/50 bg-rose-500/10"
                }`}
              >
                <p className="text-sm font-bold text-white">{outcome.message}</p>
                <p className="text-xs text-slate-200">
                  {outcome.revealExplanation}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void drawCard(false)}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    Coup de Poker (Carte suivante)
                  </button>
                  <button
                    type="button"
                    onClick={() => void drawCard(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-fuchsia-400/50 bg-fuchsia-400/15 px-4 py-2 text-xs font-bold text-fuchsia-200 hover:bg-fuchsia-400/25"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Générer une carte mystère par IA
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Album TCG */}
          <aside className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 space-y-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-amber-300">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Album TCG du Musée
            </h3>
            <p className="text-xs text-slate-400">
              Gagnez des paris pour collectionner les cartes rares des réussites
              (et des bluffs démasqués).
            </p>
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {session && session.unlocked_cards.length > 0 ? (
                session.unlocked_cards.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-amber-400/30 bg-slate-950 p-3 text-xs"
                  >
                    <div className="flex justify-between">
                      <span className="font-bold text-amber-300">
                        {c.rarity}
                      </span>
                      <span className="text-slate-400">{c.year}</span>
                    </div>
                    <p className="mt-1 font-semibold text-white">{c.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {c.isBluff ? "Bluff démasqué" : "Réussite validée"}
                    </p>
                  </div>
                ))
              ) : (
                <p className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-500">
                  Aucune carte encore débloquée. Placez votre premier pari !
                </p>
              )}
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}
