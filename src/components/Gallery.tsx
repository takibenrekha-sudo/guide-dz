import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { GALLERY } from "../constants";

export default function Gallery() {
  const [index, setIndex] = useState(1); // on ouvre directement sur une page intérieure
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const total = GALLERY.length;
  const current = GALLERY[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + total) % total);
      setZoomed(false);
    },
    [total]
  );

  const open = () => dialogRef.current?.showModal();
  const close = () => {
    dialogRef.current?.close();
    setZoomed(false);
  };

  // Navigation clavier dans la visionneuse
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
      if (touchX.current === null || zoomed) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  return (
    <section id="extraits" className="border-y border-line bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 grid-cols-1 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Extraits</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
              Feuilletez <span className="italic">avant de commander.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              De vraies pages du guide. Ouvrez-les en plein écran et zoomez pour juger de la lisibilité
              des tableaux.
            </p>

            <ol className="mt-10 hidden space-y-1 lg:block">
              {GALLERY.map((g, i) => (
                <li key={g.src}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index ? "true" : undefined}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      i === index ? "bg-white font-semibold text-ink shadow-sm" : "text-muted hover:bg-white/60 hover:text-ink"
                    }`}
                  >
                    <span className="w-5 text-xs tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                    {g.caption}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-3xl bg-white p-4 shadow-[0_30px_60px_-30px_rgb(13_38_43/0.3)] sm:p-8" {...swipe}>
              <button
                type="button"
                onClick={open}
                className="group relative mx-auto block w-full max-w-md cursor-zoom-in"
                aria-label={`Agrandir : ${current.caption}`}
              >
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={1000}
                  height={1414}
                  loading="lazy"
                  decoding="async"
                  className="animate-rise mx-auto w-full rounded-md shadow-[0_0_0_1px_var(--color-line),0_20px_40px_-20px_rgb(13_38_43/0.35)]"
                  style={{ animationDuration: "0.5s" }}
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  Plein écran
                </span>
              </button>

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Page précédente"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-sand"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <p className="text-center text-sm" aria-live="polite">
                  <span className="font-semibold text-ink">{current.caption}</span>
                  <span className="ml-2 text-muted tabular-nums">
                    {index + 1}/{total}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Page suivante"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-sand"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Miniatures (mobile & tablette) */}
            <div className="mt-5 flex gap-3 overflow-x-auto pb-2 lg:hidden">
              {GALLERY.map((g, i) => (
                <button
                  key={g.thumb}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={g.caption}
                  aria-current={i === index ? "true" : undefined}
                  className={`w-16 shrink-0 overflow-hidden rounded-md transition-[box-shadow,opacity] ${
                    i === index ? "opacity-100 ring-2 ring-teal ring-offset-2 ring-offset-sand" : "opacity-60"
                  }`}
                >
                  <img src={g.thumb} alt="" width={240} height={339} loading="lazy" className="w-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Visionneuse plein écran */}
      <dialog
        ref={dialogRef}
        aria-label={`Extrait : ${current.caption}`}
        onClose={() => setZoomed(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm">
              <span className="font-semibold">{current.caption}</span>
              <span className="ml-2 text-white/60 tabular-nums">
                {index + 1}/{total}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Réduire" : "Zoomer"}
                className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                {zoomed ? <ZoomOut className="size-5" aria-hidden="true" /> : <ZoomIn className="size-5" aria-hidden="true" />}
              </button>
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
          </div>

          <div
            className={`relative flex-1 ${zoomed ? "overflow-auto" : "flex items-center justify-center overflow-hidden"} px-4 pb-4`}
            {...swipe}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <img
              src={current.src}
              alt={current.alt}
              onClick={() => setZoomed((z) => !z)}
              className={
                zoomed
                  ? "mx-auto w-[200%] max-w-none cursor-zoom-out sm:w-[140%] lg:w-full lg:max-w-4xl"
                  : "max-h-full w-auto max-w-full cursor-zoom-in rounded-sm object-contain"
              }
            />
          </div>

          <div className="flex items-center justify-center gap-3 pb-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Page précédente"
              className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Page suivante"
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
