"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Cpu,
  Dices,
  FileSearch,
  Landmark,
  ShieldAlert,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Le Musée & RAG", icon: Landmark },
  { href: "/data-detective", label: "Data Detective", icon: FileSearch },
  { href: "/docagent", label: "DocAgent", icon: Bot },
  { href: "/info-intox", label: "Info ou Intox", icon: ShieldAlert },
  { href: "/casino", label: "All-In Casino", icon: Dices },
  { href: "/mcp", label: "Serveur MCP", icon: Cpu },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-amber-400/20 bg-[#0b1730]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-lg px-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400/15 border border-amber-400/40 text-amber-300">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-wide text-amber-300">
              MUSÉE 2006–2046
            </p>
            <p className="text-[11px] text-slate-300">
              Réussites de l&apos;Humanité · Nuit de l&apos;Info
            </p>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="flex flex-wrap gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-sm"
                    : "bg-slate-900/80 text-slate-200 hover:bg-slate-800 border border-slate-700/70"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
