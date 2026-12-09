import { useEffect, useState } from "react";
import { BOOK_PRICE, formatDA } from "../constants";

export const Logo = ({ light = false, href = "#top" }: { light?: boolean; href?: string }) => (
  <a href={href} className="flex items-center gap-2.5" aria-label="Guide des Médicaments en Algérie — accueil">
    <span
      aria-hidden="true"
      className={`grid size-8 place-items-center rounded-lg ${light ? "bg-lime" : "bg-ink"}`}
    >
      <svg viewBox="0 0 16 16" className="size-3.5">
        <path
          d="M2 8h12M8 2v12"
          stroke={light ? "#0d262b" : "#c5da4f"}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
    <span className="leading-none">
      <span className={`block text-[13px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Guide des Médicaments
      </span>
      <span className={`mt-1 block text-[10px] font-medium tracking-[0.18em] uppercase ${light ? "text-white/55" : "text-muted"}`}>
        Algérie · Édition 2026
      </span>
    </span>
  </a>
);

const NAV = [
  { href: "#contenu", label: "Contenu" },
  { href: "#extraits", label: "Extraits" },
  { href: "#avis", label: "Avis" },
  { href: "#faq", label: "Questions" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm font-semibold tabular-nums text-ink sm:block">
            {formatDA(BOOK_PRICE)}
          </span>
          <a
            href="#commander"
            className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-deep"
          >
            Commander
          </a>
        </div>
      </div>
    </header>
  );
}
