// Événements Meta Pixel. Le code de base (init + PageView) est dans index.html.

type Fbq = (command: "track" | "trackCustom", event: string, params?: Record<string, unknown>) => void;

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

const track = (event: string, params?: Record<string, unknown>) => {
  try {
    window.fbq?.("track", event, params);
  } catch {
    // Un bloqueur de pub ne doit jamais casser la commande.
  }
};

let checkoutStarted = false;
let leadSent = false;

/** Le visiteur commence à remplir le formulaire (envoyé une seule fois par visite). */
export const trackInitiateCheckout = (value: number, numItems: number) => {
  if (checkoutStarted) return;
  checkoutStarted = true;
  track("InitiateCheckout", { ...CONTENT, value, num_items: numItems });
};

/**
 * Le visiteur envoie sa commande sur WhatsApp, Messenger ou Instagram
 * (une seule fois par visite, même s'il essaie plusieurs applications).
 */
export const trackLead = (value: number, numItems: number, channel: string) => {
  if (leadSent) return;
  leadSent = true;
  track("Lead", { ...CONTENT, value, num_items: numItems, channel });
};
