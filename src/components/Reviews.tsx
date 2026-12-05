import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Quote, X } from "lucide-react";
import { FEATURED_QUOTES, REVIEWS } from "../constants";

const INITIAL = 8;

export default function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const total = REVIEWS.length;
  const current = REVIEWS[index];
  const visible = expanded ? REVIEWS : REVIEWS.slice(0, INITIAL);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + total) % total), [total]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [go]);

  const swipe = {
    onTouchStart: (e: TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  return (
    <section id="avis" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Avis lecteurs</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
            Ils l'ont reçu. <span className="italic">Ils en parlent.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {total} messages envoyés à Dr Nadine Chabane par des étudiants, des pharmaciens et des médecins, publiés
            tels quels.
          </p>
        </div>

        {/* Citations mises en avant */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {FEATURED_QUOTES.map((q, i) => (
            <figure
              key={q.author}
              className={`flex flex-col rounded-3xl p-8 ${
                i === 0 ? "bg-ink text-white sm:p-10 lg:row-span-2" : "border border-line bg-white"
              }`}
            >
              <Quote
                className={`size-7 ${i === 0 ? "text-lime" : "text-teal"}`}
                aria-hidden="true"
                strokeWidth={1.6}
              />
              <blockquote
                className={`mt-5 flex-1 font-display leading-snug ${
                  i === 0 ? "text-2xl sm:text-3xl" : "text-xl text-ink sm:text-2xl"
                }`}
              >
                « {q.quote} »
              </blockquote>
              <figcaption className="mt-8 flex items-end justify-between gap-4">
                <span>
                  <span className={`block font-semibold ${i === 0 ? "text-white" : "text-ink"}`}>{q.author}</span>
                  <span className={`block text-sm ${i === 0 ? "text-white/55" : "text-muted"}`}>{q.role}</span>
                </span>
                <button
                  type="button"
                  onClick={() => open(q.review)}
                  className={`shrink-0 text-sm font-semibold underline decoration-1 underline-offset-4 ${
                    i === 0 ? "text-lime hover:text-white" : "text-teal hover:text-ink"
                  }`}
                >
                  Voir le message
                </button>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Mur de captures */}
        <div className="relative mt-6">
          <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
            {visible.map((r, i) => {
              const tall = r.height / r.width > 1.75;
              return (
                <li key={r.src} className="mb-3 break-inside-avoid sm:mb-4">
                  <button
                    type="button"
                    onClick={() => open(i)}
                    aria-label={`Agrandir : ${r.alt}`}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-ink shadow-[0_16px_32px_-24px_rgb(13_38_43/0.5)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <img
                      src={r.thumb}
                      alt={r.alt}
                      width={420}
                      height={Math.round((r.height * 420) / r.width)}
                      loading="lazy"
                      decoding="async"
                      className={`w-full ${tall ? "max-h-[420px] object-cover object-top" : ""}`}
                    />
                    {tall && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent"
                      />
                    )}
                    <span className="absolute right-2.5 bottom-2.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      Lire
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {!expanded && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-paper via-paper/80 to-transparent" />
          )}
        </div>

        {!expanded && (
          <div className="relative mt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-ink/25"
            >
              Voir les {total} messages
              <ChevronDown className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Visionneuse */}
      <dialog
        ref={dialogRef}
        aria-label="Message de lecteur"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm text-white/70 tabular-nums">
              Message {index + 1}/{total}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              autoFocus
              className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-start justify-center overflow-y-auto px-4 pb-4"
            onClick={(e) => e.target === e.currentTarget && close()}
            {...swipe}
          >
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="animate-rise w-full max-w-md rounded-2xl"
              style={{ animationDuration: "0.4s" }}
            />
          </div>

          <div className="flex items-center justify-center gap-3 pb-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Message précédent"
              className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Message suivant"
              className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
