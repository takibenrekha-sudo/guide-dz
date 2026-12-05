import { ArrowRight, Banknote, MessageCircleHeart, Store, Truck } from "lucide-react";
import { BOOK_PRICE, DELIVERABLE_WILAYAS, IMAGES, REVIEWS, formatDA } from "../constants";

const TRUST = [
  { icon: Banknote, label: "Paiement à la livraison" },
  { icon: Truck, label: `Livraison dans ${DELIVERABLE_WILAYAS} wilayas` },
  { icon: Store, label: "À domicile ou en stop desk" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Fond : halo discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-10%] size-[620px] rounded-full bg-teal-tint blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[22%] size-64 rounded-full bg-lime/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 grid-cols-1 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
            <span className="size-1.5 rounded-full bg-lime-deep" aria-hidden="true" />
            2e édition · Mise à jour 2026
          </p>

          <h1
            className="animate-rise mt-6 font-display text-[2.75rem] leading-[1.02] font-medium tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.5rem]"
            style={{ animationDelay: "80ms" }}
          >
            Guide des médicaments <span className="text-teal italic">en Algérie</span>
          </h1>

          <p
            className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "160ms" }}
          >
            Plus de <strong className="font-semibold text-ink">1&nbsp;500 DCI</strong> et{" "}
            <strong className="font-semibold text-ink">4&nbsp;000 spécialités</strong> en tableaux
            synthétiques&nbsp;: formes, dosages, conditionnements et laboratoires, organisés par
            classes thérapeutiques.
          </p>

          <p className="animate-rise mt-4 text-sm text-muted" style={{ animationDelay: "200ms" }}>
            Par <span className="font-semibold text-ink">Dr Nadine Chabane</span>, pharmacienne
          </p>

          <div
            className="animate-rise mt-9 flex flex-col gap-5 sm:flex-row sm:items-center"
            style={{ animationDelay: "260ms" }}
          >
            <a
              id="hero-cta"
              href="#commander"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-ink pr-3 pl-7 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgb(13_38_43/0.6)] transition-colors hover:bg-teal-deep"
            >
              Commander le guide
              <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </a>
            <div className="flex items-baseline gap-2 sm:pl-2">
              <span className="font-display text-3xl font-medium tabular-nums text-ink">
                {formatDA(BOOK_PRICE)}
              </span>
              <span className="text-sm text-muted">+ livraison</span>
            </div>
          </div>

          <ul
            className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6"
            style={{ animationDelay: "320ms" }}
          >
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <Icon className="size-4 text-teal" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <a
            href="#avis"
            className="animate-rise group mt-6 inline-flex items-center gap-3 rounded-full border border-line bg-white/70 py-1.5 pr-4 pl-1.5 text-sm backdrop-blur transition-colors hover:border-teal/40"
            style={{ animationDelay: "380ms" }}
          >
            <span className="grid size-7 place-items-center rounded-full bg-lime text-ink" aria-hidden="true">
              <MessageCircleHeart className="size-4" strokeWidth={2} />
            </span>
            <span className="font-medium text-ink">
              {REVIEWS.length} messages de lecteurs
            </span>
            <ArrowRight className="size-3.5 text-teal transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        {/* Visuel produit */}
        <div className="relative order-first mx-auto w-full max-w-[320px] sm:max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative mx-auto w-full max-w-[460px]">
            {/* Ombre portée au sol sous la pile de livres */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[8%] bottom-[1%] h-[9%] rounded-[50%] bg-ink/30 blur-2xl"
            />
            <img
              src={IMAGES.livre}
              alt="Guide des médicaments en Algérie, 2e édition mise à jour 2026, Dr Nadine Chabane : plus de 1 500 DCI et 4 000 spécialités"
              width={900}
              height={985}
              fetchPriority="high"
              className="animate-rise relative w-full drop-shadow-[0_24px_30px_rgb(13_38_43/0.22)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
