"use client";

import { useState } from "react";
import { resolveExhibitImageUrl } from "@/lib/images";
import type { Exhibit } from "@/lib/types";

interface ExhibitImageProps {
  exhibit: Pick<Exhibit, "slug" | "title" | "year" | "hall" | "image_url">;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  overlayGradient?: boolean;
}

/**
 * Cadre photographique muséal sobre (style Louvre.fr) pour nos 17 visuels locaux WebP
 * avec cartel typographique de secours si une image externe manque.
 */
export default function ExhibitImage({
  exhibit,
  className = "",
  aspectClassName = "aspect-[16/10]",
  priority = false,
  overlayGradient = false,
}: ExhibitImageProps) {
  const src = resolveExhibitImageUrl(exhibit);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`Archive muséale ${exhibit.year} — ${exhibit.title}`}
        className={`relative flex flex-col justify-between overflow-hidden bg-[#1A1A1A] p-6 text-white ${aspectClassName} ${className}`}
      >
        <div className="font-louvre-label flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C6C6C6]">
          <span>Archive {exhibit.year}</span>
          <span>{exhibit.hall}</span>
        </div>
        <div className="my-auto py-3">
          <p className="font-louvre-serif text-4xl font-normal text-white/25">
            {exhibit.year}
          </p>
          <p className="font-louvre-serif mt-1 line-clamp-2 text-lg text-white">
            {exhibit.title}
          </p>
        </div>
        <div className="h-[2px] w-12 bg-[#007A7C]" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#1A1A1A] ${aspectClassName} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${exhibit.title} (${exhibit.year})`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {overlayGradient && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
        />
      )}
    </div>
  );
}
