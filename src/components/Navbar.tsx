"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Exposition" },
  { href: "/docagent", label: "DocAgent" },
  { href: "/info-intox", label: "Info ou Intox" },
  { href: "/mcp", label: "Serveur MCP" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DDD2] bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-3 rounded focus:outline-none focus:ring-2 focus:ring-[#1B3B6F]"
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-[#141413] transition group-hover:text-[#1B3B6F]">
            Musée 2006–2046
          </span>
          <span className="hidden text-xs tracking-wide text-[#5C5952] sm:inline">
            Réussites de l&apos;Humanité
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="flex flex-wrap items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm transition focus:outline-none focus:ring-2 focus:ring-[#1B3B6F] ${
                  active
                    ? "font-semibold text-[#1B3B6F]"
                    : "text-[#5C5952] hover:text-[#141413]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[#1B3B6F]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
