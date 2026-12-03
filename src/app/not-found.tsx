import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto my-16 max-w-xl border border-[#E5E5E5] bg-[#F6F6F6] p-12 text-center space-y-5">
      <p className="font-louvre-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007A7C]">
        Erreur 404 · Salle introuvable
      </p>
      <h1 className="font-louvre-serif text-3xl font-normal text-black md:text-4xl">
        Cette archive n&apos;existe pas dans le musée.
      </h1>
      <p className="text-sm leading-relaxed text-[#5A5A5A]">
        L&apos;adresse demandée ne correspond à aucune œuvre ni galerie recensée
        entre 2006 et 2046.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="font-louvre-label inline-flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#333333]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/explore"
          className="font-louvre-label inline-flex items-center gap-2 rounded-full border border-black bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Exploration libre
        </Link>
      </div>
    </div>
  );
}
