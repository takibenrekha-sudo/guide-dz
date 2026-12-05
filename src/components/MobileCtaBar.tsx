import { useEffect, useState } from "react";
import { BOOK_PRICE, formatDA } from "../constants";

/**
 * Barre d'achat collante sur mobile : apparaît une fois le bouton du hero
 * dépassé, disparaît quand le formulaire de commande est à l'écran.
 */
export default function MobileCtaBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [orderVisible, setOrderVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const order = document.getElementById("commander");
    if (!hero || !order) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroVisible(e.isIntersecting || e.boundingClientRect.top > 0);
        if (e.target === order) setOrderVisible(e.isIntersecting);
      }
    });
    io.observe(hero);
    io.observe(order);
    return () => io.disconnect();
  }, []);

  const show = !heroVisible && !orderVisible;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="font-display text-lg font-medium text-ink tabular-nums">{formatDA(BOOK_PRICE)}</p>
          <p className="text-xs text-muted">Paiement à la livraison</p>
        </div>
        <a
          href="#commander"
          tabIndex={show ? 0 : -1}
          className="inline-flex h-12 shrink-0 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white"
        >
          Commander
        </a>
      </div>
    </div>
  );
}
