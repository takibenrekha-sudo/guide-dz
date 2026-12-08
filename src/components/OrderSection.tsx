import { useState, type FormEvent, type ReactNode } from "react";
import {
  AlertCircle,
  Banknote,
  ChevronDown,
  CircleCheck,
  House,
  Lock,
  MapPin,
  Minus,
  Phone,
  Plus,
  Store,
} from "lucide-react";
import {
  BOOK_PRICE,
  CHANNELS,
  SHIPPING_DATA,
  WILAYAS,
  buildOrderMessage,
  formatDA,
  getShippingPrice,
} from "../constants";
import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "./BrandIcons";
import { trackInitiateCheckout, trackLead } from "../pixel";
import { describeStopDesk, formatPhone, getStopDesks, type StopDesk } from "../stopDesks";

const MAX_QTY = 20;

type Mode = "Domicile" | "Bureau";
type FieldName = "nom" | "telephone" | "wilaya" | "commune" | "adresse";
type FormState = Record<FieldName, string>;
type ErrorKey = FieldName | "bureau";
type Errors = Partial<Record<ErrorKey, string>>;

const FIELD_ORDER: ErrorKey[] = ["nom", "telephone", "wilaya", "commune", "bureau", "adresse"];
const EMPTY: FormState = { nom: "", telephone: "", wilaya: "", commune: "", adresse: "" };

/** "+213 6 61 23 45 67" → "0661234567" */
const normalizePhone = (v: string) => {
  let d = v.replace(/[\s.\-()]/g, "");
  if (d.startsWith("+213")) d = "0" + d.slice(4);
  else if (d.startsWith("00213")) d = "0" + d.slice(5);
  return d;
};
const PHONE_RE = /^0[567]\d{8}$/;

const MODE_LABEL: Record<Mode, string> = { Domicile: "À domicile", Bureau: "Stop desk" };

function validate(f: FormState, mode: Mode, shipping: number, deskMissing: boolean): Errors {
  const e: Errors = {};
  if (f.nom.trim().length < 3) e.nom = "Indiquez votre nom et prénom.";
  if (!f.telephone.trim()) e.telephone = "Indiquez un numéro pour que le livreur puisse vous joindre.";
  else if (!PHONE_RE.test(normalizePhone(f.telephone)))
    e.telephone = "Numéro mobile invalide : 10 chiffres commençant par 05, 06 ou 07.";
  if (!f.wilaya) e.wilaya = "Choisissez votre wilaya.";
  else {
    const d = SHIPPING_DATA[f.wilaya];
    if (d && d.domicile === 0 && d.bureau === 0)
      e.wilaya = "Désolé, la livraison n'est pas encore disponible dans cette wilaya.";
    else if (shipping === 0)
      e.wilaya = `La livraison ${mode === "Domicile" ? "à domicile" : "en stop desk"} n'est pas disponible ici : choisissez l'autre mode.`;
  }
  if (!f.commune.trim()) e.commune = "Indiquez votre commune.";
  if (deskMissing) e.bureau = "Choisissez le bureau où vous retirerez votre colis.";
  if (mode === "Domicile" && f.adresse.trim().length < 4)
    e.adresse = "Indiquez une adresse précise pour la livraison à domicile.";
  return e;
}

const inputClass = (error?: string) =>
  `block h-12 w-full rounded-xl border bg-white px-4 text-base text-ink transition-[border-color,box-shadow] outline-none placeholder:text-muted/60 focus:border-teal focus:ring-4 focus:ring-teal/15 ${
    error ? "border-danger" : "border-line hover:border-ink/25"
  }`;

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (facultatif)</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-msg`} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Contenu d'une carte « bureau de retrait » : nom, adresse (arabe ou français), téléphones. */
function StopDeskInfo({ desk, active }: { desk: StopDesk; active: boolean }) {
  return (
    <>
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${
          active ? "bg-teal text-white" : "bg-sand text-ink-soft"
        }`}
      >
        <MapPin className="size-5" aria-hidden="true" strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        {desk.name && <span className="block text-[15px] font-semibold text-ink">{desk.name}</span>}
        {desk.address && (
          <span dir="auto" className="block text-sm leading-relaxed text-ink-soft">
            {desk.address}
          </span>
        )}
        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted tabular-nums">
          <Phone className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only">Téléphone du bureau :</span>
          {desk.phones.map((p) => (
            <span key={p} className="whitespace-nowrap">
              {formatPhone(p)}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}

const StepTitle = ({ n, children }: { n: number; children: ReactNode }) => (
  <legend className="flex items-center gap-3 text-base font-semibold text-ink">
    <span className="grid size-7 place-items-center rounded-full bg-ink text-xs font-semibold text-lime tabular-nums">
      {n}
    </span>
    {children}
  </legend>
);

type Channel = "whatsapp" | "messenger" | "instagram";

const SEND_CHANNELS: {
  id: Channel;
  label: string;
  Icon: (p: { className?: string }) => ReactNode;
  className: string;
}[] = [
  {
    id: "whatsapp",
    label: "Envoyer sur WhatsApp",
    Icon: WhatsAppIcon,
    className: "bg-[#25D366] text-ink hover:bg-[#3ee07a]",
  },
  {
    id: "messenger",
    label: "Envoyer sur Messenger",
    Icon: MessengerIcon,
    className: "bg-white text-ink hover:bg-white/90",
  },
  {
    id: "instagram",
    label: "Envoyer sur Instagram",
    Icon: InstagramIcon,
    className: "bg-white text-ink hover:bg-white/90",
  },
];

const SENT_NOTICE: Record<Channel, string> = {
  whatsapp: "Votre commande est prête dans WhatsApp : appuyez sur Envoyer pour nous la transmettre.",
  messenger:
    "Votre commande est prête dans Messenger : appuyez sur Envoyer. Si le message est vide, collez-le, il est déjà copié.",
  instagram: "Votre commande est copiée : collez-la dans la conversation Instagram, puis envoyez-la.",
};

export default function OrderSection() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [mode, setMode] = useState<Mode>("Domicile");
  const [qty, setQty] = useState(1);
  const [touched, setTouched] = useState<Partial<Record<ErrorKey, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<Channel | null>(null);
  const [deskIndex, setDeskIndex] = useState<number | null>(null);

  const prices = form.wilaya ? SHIPPING_DATA[form.wilaya] : undefined;
  const shipping = getShippingPrice(form.wilaya, mode);
  const subtotal = qty * BOOK_PRICE;
  const total = subtotal + shipping;

  // Stop desk : un seul bureau → choisi d'office ; plusieurs → le client choisit.
  const stopDeskMode = mode === "Bureau" && shipping > 0;
  const desks = form.wilaya ? getStopDesks(form.wilaya) : [];
  const desk = !stopDeskMode
    ? undefined
    : desks.length === 1
      ? desks[0]
      : deskIndex !== null
        ? desks[deskIndex]
        : undefined;

  const errors = validate(form, mode, shipping, stopDeskMode && desks.length > 1 && !desk);
  const showError = (f: ErrorKey) => ((touched[f] || submitted) && errors[f]) || undefined;

  const set = (f: FieldName) => (e: { target: { value: string } }) =>
    setForm((s) => ({ ...s, [f]: e.target.value }));
  const blur = (f: FieldName) => () => setTouched((t) => ({ ...t, [f]: true }));

  const onWilaya = (value: string) => {
    setForm((s) => ({ ...s, wilaya: value }));
    setTouched((t) => ({ ...t, wilaya: true }));
    setDeskIndex(null);
    // Bascule automatiquement vers le seul mode disponible, s'il y en a un.
    const d = SHIPPING_DATA[value];
    if (!d) return;
    if (mode === "Domicile" && d.domicile === 0 && d.bureau > 0) setMode("Bureau");
    if (mode === "Bureau" && d.bureau === 0 && d.domicile > 0) setMode("Domicile");
  };

  const aria = (f: FieldName) => ({
    "aria-invalid": showError(f) ? true : undefined,
    "aria-describedby": showError(f) || f === "telephone" ? `${f}-msg` : undefined,
  });

  const message = buildOrderMessage({
    ...form,
    telephone: normalizePhone(form.telephone),
    adresse: mode === "Domicile" ? form.adresse : "",
    bureau: desk ? describeStopDesk(desk) : undefined,
    mode,
    qty,
    shipping,
    total,
  });
  const channelUrl = (c: Channel) => (c === "instagram" ? CHANNELS.instagram() : CHANNELS[c](message));

  /** Vérifie le formulaire puis ouvre la conversation avec la commande déjà rédigée. */
  const send = (c: Channel) => {
    setSubmitted(true);
    const first = FIELD_ORDER.find((f) => errors[f]);
    if (first) {
      setSent(null);
      document.getElementById(first)?.focus();
      return;
    }
    if (c !== "whatsapp") navigator.clipboard?.writeText(message).catch(() => {});
    window.open(channelUrl(c), "_blank", "noopener");
    trackLead(total, qty, c);
    setSent(c);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send("whatsapp");
  };

  return (
    <section id="commander" className="border-t border-line bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Commande</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
                Recevez votre exemplaire, <span className="italic">payez à la livraison.</span>
              </h2>
              <p className="mt-5 text-lg text-muted">
                Remplissez vos informations, puis envoyez votre commande sur WhatsApp, Messenger ou Instagram. Nous la confirmons avec vous directement dans la conversation.
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              onFocusCapture={() => trackInitiateCheckout(form.wilaya && shipping > 0 ? total : subtotal, qty)}
              noValidate
              className="mt-14 grid gap-6 grid-cols-1 lg:grid-cols-12 lg:items-start">

              <div className="space-y-10 rounded-3xl border border-line bg-white p-6 sm:p-10 lg:col-span-7">
                <fieldset className="space-y-6">
                  <StepTitle n={1}>Vos coordonnées</StepTitle>
                  <Field id="nom" label="Nom et prénom" error={showError("nom")}>
                    <input
                      id="nom"
                      autoComplete="name"
                      value={form.nom}
                      onChange={set("nom")}
                      onBlur={blur("nom")}
                      placeholder="Ex. Amina Benali"
                      className={inputClass(showError("nom"))}
                      {...aria("nom")}
                    />
                  </Field>
                  <Field
                    id="telephone"
                    label="Téléphone mobile"
                    hint="Le livreur vous appellera sur ce numéro."
                    error={showError("telephone")}
                  >
                    <input
                      id="telephone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={form.telephone}
                      onChange={set("telephone")}
                      onBlur={blur("telephone")}
                      placeholder="06 12 34 56 78"
                      className={`${inputClass(showError("telephone"))} tabular-nums`}
                      {...aria("telephone")}
                    />
                  </Field>
                </fieldset>

                <div className="h-px bg-line" />

                <fieldset className="space-y-6">
                  <StepTitle n={2}>Livraison</StepTitle>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="wilaya" label="Wilaya" error={showError("wilaya")}>
                      <div className="relative">
                        <select
                          id="wilaya"
                          value={form.wilaya}
                          onChange={(e) => onWilaya(e.target.value)}
                          onBlur={blur("wilaya")}
                          className={`${inputClass(showError("wilaya"))} appearance-none pr-10`}
                          {...aria("wilaya")}
                        >
                          <option value="">Sélectionner…</option>
                          {WILAYAS.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                      </div>
                    </Field>
                    <Field id="commune" label="Commune" error={showError("commune")}>
                      <input
                        id="commune"
                        autoComplete="address-level2"
                        value={form.commune}
                        onChange={set("commune")}
                        onBlur={blur("commune")}
                        placeholder="Ex. Bab Ezzouar"
                        className={inputClass(showError("commune"))}
                        {...aria("commune")}
                      />
                    </Field>
                  </div>

                  <div role="radiogroup" aria-label="Mode de livraison" className="grid gap-3 sm:grid-cols-2">
                    {(["Domicile", "Bureau"] as Mode[]).map((m) => {
                      const price = prices ? (m === "Domicile" ? prices.domicile : prices.bureau) : null;
                      const unavailable = price === 0;
                      const Icon = m === "Domicile" ? House : Store;
                      return (
                        <label
                          key={m}
                          className={`relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-[border-color,background-color,box-shadow] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/20 ${
                            unavailable
                              ? "cursor-not-allowed border-line bg-paper opacity-60"
                              : mode === m
                                ? "border-teal bg-teal-tint/60 shadow-[inset_0_0_0_1px_var(--color-teal)]"
                                : "border-line hover:border-ink/25"
                          }`}
                        >
                          <input
                            type="radio"
                            name="mode"
                            value={m}
                            checked={mode === m}
                            disabled={unavailable}
                            onChange={() => setMode(m)}
                            className="sr-only"
                          />
                          <span
                            className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                              mode === m && !unavailable ? "bg-teal text-white" : "bg-sand text-ink-soft"
                            }`}
                          >
                            <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] font-semibold text-ink">{MODE_LABEL[m]}</span>
                            <span className="block text-sm text-muted">
                              {m === "Domicile" ? "Livré à votre adresse" : "Retrait au bureau du transporteur"}
                            </span>
                          </span>
                          {price !== null && (
                            <span
                              className={`text-sm font-semibold whitespace-nowrap tabular-nums ${
                                unavailable ? "text-muted" : "text-ink"
                              }`}
                            >
                              {unavailable ? "Indisponible" : formatDA(price)}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>

                  {mode === "Domicile" ? (
                    <Field id="adresse" label="Adresse de livraison" error={showError("adresse")}>
                      <input
                        id="adresse"
                        autoComplete="street-address"
                        value={form.adresse}
                        onChange={set("adresse")}
                        onBlur={blur("adresse")}
                        placeholder="Cité, rue, n° de bâtiment…"
                        className={inputClass(showError("adresse"))}
                        {...aria("adresse")}
                      />
                    </Field>
                  ) : (
                    <div>
                      <p id="bureau-label" className="text-sm font-medium text-ink">
                        Bureau de retrait
                      </p>
                      {!form.wilaya ? (
                        <p className="mt-2 text-sm text-muted">
                          Choisissez votre wilaya pour voir le bureau où retirer votre colis.
                        </p>
                      ) : !stopDeskMode ? null : desks.length === 0 ? (
                        <p className="mt-2 text-sm text-muted">
                          Nous vous indiquerons le bureau de retrait dans la conversation.
                        </p>
                      ) : desks.length === 1 ? (
                        <>
                          <div className="mt-2 flex items-start gap-4 rounded-2xl border border-teal bg-teal-tint/60 p-4 shadow-[inset_0_0_0_1px_var(--color-teal)]">
                            <StopDeskInfo desk={desks[0]} active />
                          </div>
                          <p className="mt-2 text-sm text-muted">
                            Vous retirez votre colis à ce bureau et payez sur place.
                          </p>
                        </>
                      ) : (
                        <>
                          <div
                            role="radiogroup"
                            aria-labelledby="bureau-label"
                            aria-describedby="bureau-msg"
                            className="mt-2 grid gap-3"
                          >
                            {desks.map((d, i) => {
                              const active = deskIndex === i;
                              return (
                                <label
                                  key={d.name ?? i}
                                  className={`relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-[border-color,background-color,box-shadow] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/20 ${
                                    active
                                      ? "border-teal bg-teal-tint/60 shadow-[inset_0_0_0_1px_var(--color-teal)]"
                                      : showError("bureau")
                                        ? "border-danger"
                                        : "border-line hover:border-ink/25"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="bureau"
                                    id={i === 0 ? "bureau" : undefined}
                                    checked={active}
                                    onChange={() => setDeskIndex(i)}
                                    className="sr-only"
                                  />
                                  <StopDeskInfo desk={d} active={active} />
                                </label>
                              );
                            })}
                          </div>
                          {showError("bureau") ? (
                            <p id="bureau-msg" className="mt-2 flex items-start gap-1.5 text-sm text-danger">
                              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                              {showError("bureau")}
                            </p>
                          ) : (
                            <p id="bureau-msg" className="mt-2 text-sm text-muted">
                              {desks.length} bureaux dans votre wilaya : choisissez le plus proche de chez vous.
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </fieldset>
              </div>

              {/* Récapitulatif */}
              <aside className="rounded-3xl bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">Votre commande</h3>

                <div className="mt-6 flex gap-4">
                  <img
                    src="/livre-2026-thumb.webp"
                    alt=""
                    width={240}
                    height={263}
                    loading="lazy"
                    className="w-20 shrink-0 self-start drop-shadow-lg"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-snug font-medium">Guide des médicaments en Algérie</p>
                    <p className="mt-1 text-sm text-white/55">2e édition 2026 · A4 · 322 pages</p>
                    <div className="mt-3 inline-flex items-center rounded-full border border-white/15">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        disabled={qty <= 1}
                        aria-label="Retirer un exemplaire"
                        className="grid size-10 place-items-center rounded-full text-white/80 hover:text-white disabled:opacity-30"
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
                        <span className="sr-only">Quantité : </span>
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                        disabled={qty >= MAX_QTY}
                        aria-label="Ajouter un exemplaire"
                        className="grid size-10 place-items-center rounded-full text-white/80 hover:text-white disabled:opacity-30"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <dl className="mt-8 space-y-3 border-t border-white/10 pt-6 text-[15px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/65">
                      {qty} × {formatDA(BOOK_PRICE)}
                    </dt>
                    <dd className="font-medium tabular-nums">{formatDA(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/65">
                      Livraison{form.wilaya ? ` · ${MODE_LABEL[mode].toLowerCase()}` : ""}
                    </dt>
                    <dd className="font-medium tabular-nums">
                      {!form.wilaya ? (
                        <span className="text-white/45">Choisir la wilaya</span>
                      ) : shipping === 0 ? (
                        <span className="text-[#ffb4a8]">Indisponible</span>
                      ) : (
                        formatDA(shipping)
                      )}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-6" aria-live="polite">
                  {form.wilaya && shipping > 0 ? (
                    <>
                      <span className="text-sm text-white/65">Total à payer à la livraison</span>
                      <span className="font-display text-4xl font-medium tracking-tight tabular-nums">
                        {formatDA(total)}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-sm text-white/65">
                        Sous-total
                        <span className="block text-xs text-white/45">Livraison calculée selon la wilaya</span>
                      </span>
                      <span className="font-display text-4xl font-medium tracking-tight text-white/80 tabular-nums">
                        {formatDA(subtotal)}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-8">
                  <p className="text-sm font-medium text-white/80">Envoyer ma commande via</p>
                  <div className="mt-3 space-y-2.5">
                    {SEND_CHANNELS.map(({ id, label, Icon, className }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => send(id)}
                        className={`flex h-13 w-full items-center justify-center gap-2.5 rounded-full text-base font-semibold transition-[background-color,transform] active:scale-[0.99] ${className}`}
                      >
                        <Icon className="size-5" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {sent && (
                  <div role="status" className="mt-5 rounded-2xl bg-white/[0.07] p-4 text-sm text-white/85">
                    <p className="flex gap-2.5">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                      <span>
                        {SENT_NOTICE[sent]}{" "}
                        <a
                          href={channelUrl(sent)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-lime underline underline-offset-4"
                        >
                          Rouvrir la conversation
                        </a>
                      </span>
                    </p>
                    {sent !== "whatsapp" && (
                      <details className="mt-3">
                        <summary className="cursor-pointer text-white/60 hover:text-white">Afficher le message à coller</summary>
                        <pre className="mt-2 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-white/80 select-all">
                          {message}
                        </pre>
                      </details>
                    )}
                  </div>
                )}

                <ul className="mt-6 space-y-2.5 text-sm text-white/65">
                  <li className="flex items-center gap-2.5">
                    <Banknote className="size-4 text-lime" aria-hidden="true" />
                    Paiement en espèces à la réception
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Lock className="size-4 text-lime" aria-hidden="true" />
                    Aucune carte bancaire demandée
                  </li>
                </ul>
              </aside>
            </form>
      </div>
    </section>
  );
}

