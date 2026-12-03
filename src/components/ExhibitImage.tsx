"use client";

import { useState } from "react";
import { resolveExhibitImageUrl } from "@/lib/images";
import type { Exhibit } from "@/lib/types";

interface ExhibitImageProps {
  exhibit: Pick<Exhibit, "slug" | "title" | "year" | "hall" | "image_url">;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

/**
 * Affiche l'image haute qualité d'une œuvre avec un fallback éditorial muséal élégant
 * (jamais d'icône d'image cassée si une URL externe échoue ou si un visiteur n'en fournit pas).
 */
export default function ExhibitImage({
  exhibit,
  className = "",
  aspectClassName = "aspect-[16/10]",
  priority = false,
}: ExhibitImageProps) {
  const src = resolveExhibitImageUrl(exhibit);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`Archive muséale ${exhibit.year} — ${exhibit.title}`}
        className={`relative flex flex-col justify-between overflow-hidden bg-[#ECE7DC] p-6 text-[#141413] ${aspectClassName} ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#5C5952]">
          <span>Archive {exhibit.year}</span>
          <span>{exhibit.hall}</span>
        </div>
        <div className="my-auto py-4">
          <p className="font-serif text-4xl font-light tracking-tight text-[#1B3B6F]/25">
            {exhibit.year}
          </p>
          <p className="mt-2 line-clamp-2 font-serif text-lg font-medium leading-snug text-[#141413]">
            {exhibit.title}
          </p>
        </div>
        <div className="h-px w-16 bg-[#1B3B6F]/40" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#ECE7DC] ${aspectClassName} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${exhibit.title} (${exhibit.year})`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
