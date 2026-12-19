// Commande validée : numéro, envoi (Google Sheets + e-mail Formspree) et sauvegarde pour la page /merci.
import { formatDA } from "./constants";

/** Formulaire Formspree qui transmet les commandes par e-mail (l'adresse de réception se règle sur formspree.io). */
const FORMSPREE_ID = "xgovnlwy";

/**
 * Adresse de l'application Web Google Apps Script (google-apps-script/commandes.gs) qui ajoute
 * chaque commande au Google Sheets, sans limite. Vide = seulement Formspree.
 */
const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyTYc7Bg6yX32H8DdnRh9Pb_BQcUSONsckcTAyu7K9h-WM6R_BF3WtySW-Lb2DnUAM/exec";

/** Au-delà, la page de remerciement s'affiche quand même : la commande part aussi par message. */
const EMAIL_TIMEOUT_MS = 10_000;

const STORAGE_KEY = "guide-dz:commande";

export const THANK_YOU_PATH = "/merci";

export type ConfirmedOrder = {
  numero: string;
  nom: string;
  telephone: string;
  wilaya: string;
  commune: string;
  mode: "Domicile" | "Bureau";
  adresse?: string;
  bureau?: string;
  qty: number;
  shipping: number;
  total: number;
  /** Texte pré-rempli pour WhatsApp / Messenger / Instagram. */
  message: string;
  /** L'e-mail de commande est bien parti. */
  emailSent: boolean;
};

export const makeOrderNumber = () => `DZ-${Math.floor(Math.random() * 90000) + 10000}`;

/** Envoie la commande par e-mail. Renvoie false en cas d'échec, sans jamais lever d'erreur. */
export async function sendOrderEmail(o: Omit<ConfirmedOrder, "message" | "emailSent">, modified = false) {
  const fields: [string, string][] = [
    ["_subject", `📦 Commande ${o.numero}${modified ? " (modifiée)" : ""} : ${o.nom} (${o.wilaya})`],
    ["N° de commande", modified ? `${o.numero} (modifiée par le client)` : o.numero],
    ["Nom et prénom", o.nom],
    ["Téléphone", o.telephone],
    ["Wilaya", o.wilaya],
    ["Commune", o.commune],
    ["Livraison", o.mode === "Bureau" ? "Stop desk (retrait au bureau)" : "À domicile"],
  ];
  if (o.adresse) fields.push(["Adresse", o.adresse]);
  if (o.bureau) fields.push(["Bureau de retrait", o.bureau]);
  fields.push(
    ["Quantité", String(o.qty)],
    ["Frais de livraison", formatDA(o.shipping)],
    ["Total à payer à la livraison", formatDA(o.total)],
    ["Société de livraison", "Parkers"]
  );

  // Formulaire encodé (pas de JSON) : requête « simple », sans pré-vérification CORS,
  // et keepalive pour qu'elle aboutisse même si le client quitte la page.
  const post = (url: string, headers: Record<string, string> = {}) =>
    fetch(url, { method: "POST", headers, body: new URLSearchParams(fields), keepalive: true })
      .then((r) => r.ok)
      .catch(() => false);

  // La commande part vers Google Sheets ET Formspree : il suffit qu'un des deux la reçoive.
  const requests = [post(`https://formspree.io/f/${FORMSPREE_ID}`, { Accept: "application/json" })];
  if (GOOGLE_SHEET_URL) requests.push(post(GOOGLE_SHEET_URL));
  const anyOk = new Promise<boolean>((resolve) => {
    let pending = requests.length;
    for (const r of requests) r.then((ok) => (ok ? resolve(true) : --pending === 0 && resolve(false)));
  });
  const timeout = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), EMAIL_TIMEOUT_MS));
  return Promise.race([anyOk, timeout]);
}

export const saveOrder = (o: ConfirmedOrder) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(o));
  } catch {
    // Navigation privée : la page /merci s'affiche quand même, seul le rechargement la perd.
  }
};

export const loadOrder = (): ConfirmedOrder | null => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConfirmedOrder) : null;
  } catch {
    return null;
  }
};
