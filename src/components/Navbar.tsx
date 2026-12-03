"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/guided", label: "Voyage Guidé" },
  { href: "/explore", label: "Exploration Libre" },
  { href: "/docagent", label: "DocAgent" },
  { href: "/info-intox", label: "Info ou Intox" },
  { href: "/mcp", label: "MCP" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-black text-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link
          href="/"
          className="group flex items-baseline gap-3 focus:outline-none focus:ring-2 focus:ring-[#007A7C]"
        >
          <span className="font-louvre-serif text-xl tracking-[0.18em] uppercase text-white transition group-hover:text-[#FFDB7D] md:text-2xl">
            Musée
          </span>
          <span className="font-louvre-label text-[11px] font-medium tracking-[0.22em] text-[#C6C6C6]">
            2006–2046
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="flex flex-wrap items-center gap-5 md:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-louvre-label relative py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition focus:outline-none focus:ring-2 focus:ring-[#007A7C] ${
                  active
                    ? "text-white"
                    : "text-[#C6C6C6] hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[#007A7C]"
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/admin"
            className={`font-louvre-label inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition focus:outline-none focus:ring-2 focus:ring-white ${
              pathname === "/admin"
                ? "bg-white text-black"
                : "bg-[#007A7C] text-white hover:bg-[#005F61]"
            }`}
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
