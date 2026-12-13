// Événements Meta Pixel. Le code de base (init + PageView) est dans index.html.

/** Même identifiant que dans index.html. */
const PIXEL_ID = "1223184783296170";

type Fbq = {
  (command: "track", event: string, params?: Record<string, unknown>, options?: { eventID?: string }): void;
  (command: "init", pixelId: string, userData?: Record<string, string>): void;
};

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

const CONTENT = {
  content_name: "Guide des médicaments en Algérie (2e édition 2026)",
  content_category: "Livre",
  currency: "DZD",
};

/** Un bloqueur de pub ou une erreur du Pixel ne doit jamais casser la commande. */
const safely = (fn: () => void) => {
  try {
    fn();
  } catch {
    // ignoré
  }
};

const track = (event: string, params?: Record<string, unknown>, eventID?: string) =>
  safely(() => window.fbq?.("track", event, params, eventID ? { eventID } : undefined));

/** Client d'une commande validée, pour la correspondance avancée. */
export type OrderCustomer = { numero: string; telephone: string; commune: string; total: number; qty: number };

let matched = false;

/**
 * Correspondance avancée : donne au Pixel le téléphone (format international), la commune et le pays du client,
 * pour que Meta reconnaisse la personne qui a vu ou cliqué sur la pub. Le Pixel les chiffre (SHA-256) avant l'envoi.
 * Meta n'accepte ces données qu'une fois par chargement de page : un deuxième appel serait ignoré.
 */
const matchCustomer = (c: OrderCustomer) => {
  if (matched) return;
  matched = true;
  const ph = c.telephone.replace(/\D/g, "").replace(/^0/, "213"); // 0661234567 → 213661234567
  const ct = c.commune.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); // « Bab Ezzouar » → babezzouar
  const userData: Record<string, string> = { ph, country: "dz" };
  if (ct) userData.ct = ct;
  safely(() => window.fbq?.("init", PIXEL_ID, userData));
};

let checkoutStarted = false;
let leadSentFor: string | null = null;
const LEAD_KEY = "guide-dz:lead";
const contactSent = new Set<string>();

/** Le visiteur commence à remplir le formulaire (envoyé une seule fois par visite). */
export const trackInitiateCheckout = (value: number, numItems: number) => {
  if (checkoutStarted) return;
  checkoutStarted = true;
  track("InitiateCheckout", { ...CONTENT, value, num_items: numItems });
};

/**
 * Commande validée : envoyé au clic sur « Valider ma commande » (formulaire correct), avant la confirmation
 * par message, quand le visiteur est encore sur le site (et non au moment où WhatsApp s'ouvre, où la page
 * se ferme avant que Meta ne reçoive l'événement). Rappelé à l'affichage de /merci par sécurité.
 * Une seule fois par commande, même si la page est rechargée. Identifiant d'événement = numéro de commande.
 */
export const trackLead = (c: OrderCustomer) => {
  matchCustomer(c);
  let already = leadSentFor === c.numero;
  safely(() => {
    already ||= sessionStorage.getItem(LEAD_KEY) === c.numero;
    sessionStorage.setItem(LEAD_KEY, c.numero);
  });
  leadSentFor = c.numero;
  if (already) return;
  const params = { ...CONTENT, value: c.total, num_items: c.qty, content_type: "product", content_ids: ["guide-2026"] };
  track("Lead", params, c.numero);
  // Achat (paiement à la livraison) : c'est l'événement que suivent les campagnes « Ventes ».
  track("Purchase", params, c.numero);
};

/**
 * Le client clique « Confirmer sur WhatsApp / Messenger / Instagram » (une fois par commande).
 * Complément du Lead : il part au moment où l'application s'ouvre, Meta peut donc en perdre une partie.
 */
export const trackContact = (c: OrderCustomer, channel: string) => {
  if (contactSent.has(c.numero)) return;
  contactSent.add(c.numero);
  matchCustomer(c);
  track("Contact", { ...CONTENT, value: c.total, channel }, `${c.numero}-contact`);
};
