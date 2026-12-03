import Link from "next/link";
import { Dices, Landmark } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border-2 border-amber-400/40 bg-[#121a33] p-8 text-center shadow-2xl space-y-4">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/40">
        <Dices className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
        Erreur 404 · Table du Croupier 2046
      </p>
      <h1 className="text-2xl font-extrabold text-white">
        Rien ne va plus ! Vous avez misé sur une salle qui n&apos;a pas encore
        été inventée.
      </h1>
      <p className="text-sm text-slate-300">
        L&apos;Obscure IA a brouillé vos coordonnées temporelles. Reprenez la
        visite du Musée ou tentez votre chance au Salon des Hasards Heureux !
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
        >
          <Landmark className="h-4 w-4" aria-hidden="true" />
          Retour au Musée
        </Link>
        <Link
          href="/casino"
          className="inline-flex items-center gap-2 rounded-lg border border-fuchsia-400/50 bg-fuchsia-400/15 px-4 py-2 text-xs font-bold text-fuchsia-200 hover:bg-fuchsia-400/25"
        >
          <Dices className="h-4 w-4" aria-hidden="true" />
          Rejouer au Casino All-In
        </Link>
      </div>
    </div>
  );
}
