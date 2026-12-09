// Événements Meta Pixel. Le code de base (init + PageView) est dans index.html.

type Fbq = (
  command: "track" | "trackCustom",
  event: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string }
) => void;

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

const track = (event: string, params?: Record<string, unknown>, eventID?: string) => {
  try {
    window.fbq?.("track", event, params, eventID ? { eventID } : undefined);
  } catch {
    // Un bloqueur de pub ne doit jamais casser la commande.
  }
};

let checkoutStarted = false;
let leadSentFor: string | null = null;
const LEAD_KEY = "guide-dz:lead";

/** Le visiteur commence à remplir le formulaire (envoyé une seule fois par visite). */
export const trackInitiateCheckout = (value: number, numItems: number) => {
  if (checkoutStarted) return;
  checkoutStarted = true;
  track("InitiateCheckout", { ...CONTENT, value, num_items: numItems });
};

/**
 * Commande validée : envoyé à l'affichage de la page /merci, quand le visiteur est encore sur le site
 * (et non au moment où WhatsApp s'ouvre, où la page se ferme avant que Meta ne reçoive l'événement).
 * Une seule fois par commande, même si la page est rechargée.
 */
export const trackLead = (orderId: string, value: number, numItems: number) => {
  let already = leadSentFor === orderId;
  try {
    already ||= sessionStorage.getItem(LEAD_KEY) === orderId;
    sessionStorage.setItem(LEAD_KEY, orderId);
  } catch {
    // Navigation privée : la mémoire de la page suffit.
  }
  leadSentFor = orderId;
  if (already) return;
  track("Lead", { ...CONTENT, value, num_items: numItems }, orderId);
};
