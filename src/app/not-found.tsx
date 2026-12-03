import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto my-12 max-w-lg border border-[#E3DDD2] bg-white p-10 text-center space-y-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5C5952]">
        Erreur 404 · Archive introuvable
      </p>
      <h1 className="font-serif text-3xl font-normal tracking-tight text-[#141413]">
        Cette archive n&apos;existe pas dans le musée.
      </h1>
      <p className="text-sm leading-relaxed text-[#5C5952]">
        L&apos;adresse demandée ne correspond à aucune œuvre ou année recensée
        dans le catalogue 2006–2046.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#1B3B6F] px-5 py-2.5 text-xs font-medium tracking-wide text-white transition hover:bg-[#132C54]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Revenir à l&apos;exposition
        </Link>
      </div>
    </div>
  );
}
