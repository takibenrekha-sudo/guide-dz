import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, Banknote, Check, SendHorizontal } from "lucide-react";
import { BOOK_PRICE, CHANNELS, formatDA } from "../constants";
import type { ConfirmedOrder } from "../order";
import { trackContact, trackLead } from "../pixel";
import { formatPhone } from "../stopDesks";
import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Header";

type Channel = "whatsapp" | "messenger" | "instagram";

const APPS: Record<Channel, { name: string; Icon: (p: { className?: string }) => ReactNode }> = {
  whatsapp: { name: "WhatsApp", Icon: WhatsAppIcon },
  messenger: { name: "Messenger", Icon: MessengerIcon },
  instagram: { name: "Instagram", Icon: InstagramIcon },
};

const SENT_KEY = "guide-dz:message-envoye";

const STEPS = ["Commande", "Confirmation", "Livraison"];

/** Étapes de la commande : la confirmation par message est l'étape en cours tant qu'elle n'est pas faite. */
function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-start" aria-label="Étapes de la commande">
      {STEPS.map((label, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <Fragment key={label}>
            {i > 0 && (
              <li aria-hidden="true" className={`mt-3.5 h-0.5 flex-1 rounded-full ${i <= current ? "bg-teal" : "bg-line"}`} />
            )}
            <li
              className="flex w-24 shrink-0 flex-col items-center gap-2 text-center"
              aria-current={state === "current" ? "step" : undefined}
            >
              <span
                className={`grid size-7 place-items-center rounded-full text-xs font-semibold tabular-nums ${
                  state === "done"
                    ? "bg-teal text-white"
                    : state === "current"
                      ? "bg-ink text-lime ring-4 ring-lime/40"
                      : "border border-line bg-white text-muted"
                }`}
              >
                {state === "done" ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
              </span>
              <span className={`text-xs font-medium ${state === "todo" ? "text-muted" : "text-ink"}`}>
                {label}
                {state === "done" && <span className="sr-only"> (terminée)</span>}
                {state === "current" && <span className="sr-only"> (étape en cours)</span>}
              </span>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}

/** Lien qui ouvre la conversation (nouvel onglet ou application) avec le message pré-rempli. */
const AppLink = ({
  href,
  onClick,
  className,
  children,
}: {
  href: string;
  onClick: () => void;
  className: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
    className={`flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,transform] active:scale-[0.99] ${className}`}
  >
    {children}
  </a>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex justify-between gap-6 py-3">
    <dt className="shrink-0 text-muted">{label}</dt>
    <dd className="min-w-0 text-right font-medium text-ink">{children}</dd>
  </div>
);

/** Page /merci : affichée après « Valider ma commande ». Le client doit encore envoyer le message. */
export default function ThankYou({ order, onEdit }: { order: ConfirmedOrder; onEdit: () => void }) {
  const [opened, setOpened] = useState<Channel | null>(null);
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem(SENT_KEY) === order.numero;
    } catch {
      return false;
    }
  });
  const titleRef = useRef<HTMLHeadingElement>(null);

  const channelUrl = (c: Channel) => (c === "instagram" ? CHANNELS.instagram() : CHANNELS[c](order.message));

  useEffect(() => {
    // Filet de sécurité : le Lead part déjà au clic sur « Valider ma commande » (jamais deux fois par commande).
    trackLead(order);
  }, [order]);

  useEffect(() => {
    const previous = document.title;
    document.title = done
      ? "Merci ! · Guide des médicaments en Algérie"
      : "Commande enregistrée, veuillez la confirmer · Guide des médicaments en Algérie";
    return () => {
      document.title = previous;
    };
  }, [done]);

  useEffect(() => {
    // Pour les lecteurs d'écran : on annonce le nouveau titre, sans faire défiler la page.
    titleRef.current?.focus({ preventScroll: true });
  }, [done]);

  const open = (c: Channel) => {
    if (c !== "whatsapp") navigator.clipboard?.writeText(order.message).catch(() => {});
    trackContact(order, c);
    setOpened(c);
  };

  const markSent = () => {
    try {
      sessionStorage.setItem(SENT_KEY, order.numero);
    } catch {
      // Navigation privée : l'état reste affiché jusqu'au rechargement.
    }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const link = (c: Channel) => ({ href: channelUrl(c), onClick: () => open(c) });

  return (
    <div className="min-h-dvh bg-paper">
      <header className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
        <Logo href="/" />
      </header>

      <main className="mx-auto max-w-xl px-5 pt-4 pb-20 sm:pt-10">
        <Stepper current={done ? 2 : 1} />

        <div className="mt-8 text-center">
          {done && (
            <span className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-lime text-ink">
              <Check className="size-8" aria-hidden="true" strokeWidth={2.4} />
            </span>
          )}
          <h1
            ref={titleRef}
            tabIndex={-1}
            className="font-display text-[2rem] leading-[1.1] font-medium tracking-tight text-ink outline-none sm:text-5xl"
          >
            {done ? "Merci, c'est tout bon !" : "Commande enregistrée, veuillez la confirmer"}
          </h1>
          {done && (
            <p className="mt-4 text-lg text-muted">
              Nous vous répondons dans la conversation pour confirmer l'expédition. Le livreur vous appellera ensuite au{" "}
              <span className="whitespace-nowrap tabular-nums">{formatPhone(order.telephone)}</span>.
            </p>
          )}
        </div>

        {!done ? (
          <section aria-label="Envoyer le message de confirmation" className="mt-8 rounded-3xl bg-ink p-5 text-white sm:p-8">
            <AppLink {...link("whatsapp")} className="h-16 w-full bg-[#25D366] text-[17px] text-ink hover:bg-[#3ee07a]">
              <WhatsAppIcon className="size-6" />
              Confirmer sur WhatsApp
            </AppLink>
            <p className="mt-5 text-center text-sm text-white/55">ou confirmer par</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {(["messenger", "instagram"] as const).map((c) => {
                const { name, Icon } = APPS[c];
                return (
                  <AppLink key={c} {...link(c)} className="h-13 bg-white text-[15px] text-ink hover:bg-white/90">
                    <Icon className="size-5" />
                    {name}
                  </AppLink>
                );
              })}
            </div>

            {opened && (
              <div role="status" className="mt-6 rounded-2xl bg-white/[0.07] p-4 text-[15px] text-white/85">
                <p className="flex gap-3">
                  <SendHorizontal className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
                  <span>
                    {opened === "whatsapp" ? (
                      <>
                        Dans WhatsApp, appuyez sur <strong className="text-white">Envoyer</strong> : votre commande nous
                        parvient aussitôt.
                      </>
                    ) : (
                      <>
                        Dans {APPS[opened].name}, <strong className="text-white">collez le message</strong> (il est déjà
                        copié) puis appuyez sur Envoyer.
                      </>
                    )}{" "}
                    Rien ne s'est ouvert ? Essayez une autre application ci-dessus.
                  </span>
                </p>
                {opened !== "whatsapp" && (
                  <details className="mt-3 text-sm">
                    <summary className="cursor-pointer text-white/60 hover:text-white">Afficher le message à coller</summary>
                    <pre className="mt-2 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-white/80 select-all">
                      {order.message}
                    </pre>
                  </details>
                )}
                <button
                  type="button"
                  onClick={markSent}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime font-semibold text-ink transition-colors hover:bg-[#d4e66b]"
                >
                  <Check className="size-5" aria-hidden="true" strokeWidth={2.6} />
                  J'ai envoyé le message
                </button>
              </div>
            )}
          </section>
        ) : (
          <p className="mt-6 text-center text-sm text-muted">
            Message pas parti ?{" "}
            <a
              href={channelUrl("whatsapp")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal underline underline-offset-4"
            >
              Le renvoyer sur WhatsApp
            </a>
          </p>
        )}

        <section aria-labelledby="recap-titre" className="mt-6 rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 id="recap-titre" className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Votre commande
          </h2>
          <dl className="mt-3 divide-y divide-line text-[15px]">
            <Row label="Livre">
              <span className="tabular-nums">
                {order.qty} × {formatDA(BOOK_PRICE)}
              </span>
            </Row>
            <Row label="Livraison">
              {order.mode === "Bureau" ? "Stop desk" : "À domicile"} ·{" "}
              <span className="tabular-nums">{formatDA(order.shipping)}</span>
            </Row>
            <Row label="Wilaya">{order.wilaya}</Row>
            <Row label="Commune">{order.commune}</Row>
            {order.adresse && <Row label="Adresse">{order.adresse}</Row>}
            {order.bureau && (
              <Row label="Bureau">
                <span dir="auto">{order.bureau}</span>
              </Row>
            )}
            <Row label="Téléphone">
              <span className="whitespace-nowrap tabular-nums">{formatPhone(order.telephone)}</span>
            </Row>
          </dl>
          <div className="mt-3 flex items-end justify-between gap-4 border-t border-line pt-5">
            <span className="text-sm text-muted">Total à payer à la livraison</span>
            <span className="font-display text-3xl font-medium tracking-tight text-ink tabular-nums">
              {formatDA(order.total)}
            </span>
          </div>
          <p className="mt-4 flex items-center gap-2.5 text-sm text-muted">
            <Banknote className="size-4 text-lime-deep" aria-hidden="true" />
            Paiement en espèces à la réception
          </p>
        </section>

        {/* Une fois le message envoyé, la commande n'est plus modifiable depuis le site. */}
        {!done && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal underline-offset-4 hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Modifier ma commande
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
