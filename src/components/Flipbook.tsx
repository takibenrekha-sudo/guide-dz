import { ArrowUpRight, BookOpen } from "lucide-react";
import { FLIPBOOK_URL } from "../constants";

/** Extrait feuilletable de la 2e édition (Heyzine), intégré directement dans la page. */
export default function Flipbook() {
  return (
    <section id="extraits" className="border-y border-line bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Extraits</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
              Feuilletez <span className="italic">la 2e édition.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Le sommaire, de vraies pages de tableaux et la 4e de couverture : tournez les pages comme dans le livre
              et zoomez pour juger de la lisibilité.
            </p>
          </div>
          <a
            href={FLIPBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-ink/25 md:self-auto"
          >
            Ouvrir en plein écran
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-30px_rgb(13_38_43/0.3)]">
          {/* Visible le temps que le feuilletage se charge */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted" aria-hidden="true">
            <BookOpen className="size-8 animate-pulse text-teal" strokeWidth={1.5} />
            <span className="text-sm">Chargement de l'extrait…</span>
          </div>
          <iframe
            src={FLIPBOOK_URL}
            title="Extrait feuilletable du Guide des médicaments en Algérie, 2e édition 2026"
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
            className="relative block h-[72vh] max-h-[680px] min-h-[460px] w-full sm:aspect-[4/3] sm:h-auto lg:aspect-[16/10]"
          />
        </div>

        <p className="mt-4 text-center text-sm text-muted">
          Faites glisser ou utilisez les flèches pour tourner les pages.
        </p>
      </div>
    </section>
  );
}
