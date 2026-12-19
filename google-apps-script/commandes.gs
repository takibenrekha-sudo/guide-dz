// Reçoit les commandes du site (src/order.ts), les ajoute au Google Sheets et envoie un e-mail.
// Installation : voir README.md, section « Recevoir les commandes dans Google Sheets ».

/** Adresse qui reçoit un e-mail à chaque commande (laisser "" pour ne rien envoyer). */
const EMAIL_DESTINATAIRE = "";

const COLONNES = [
  "Date",
  "N° de commande",
  "Nom et prénom",
  "Téléphone",
  "Wilaya",
  "Commune",
  "Livraison",
  "Adresse",
  "Bureau de retrait",
  "Quantité",
  "Frais de livraison",
  "Total à payer à la livraison",
  "Société de livraison",
];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // deux commandes en même temps ne s'écrasent pas
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLONNES);
      sheet.setFrozenRows(1);
    }
    // Le téléphone est écrit comme du texte, sinon Sheets supprime le 0 du début.
    sheet.appendRow(
      COLONNES.map((c) => (c === "Date" ? new Date() : c === "Téléphone" ? "'" + (p[c] || "") : p[c] || ""))
    );
  } finally {
    lock.releaseLock();
  }

  if (EMAIL_DESTINATAIRE) {
    try {
      const corps = COLONNES.slice(1)
        .filter((c) => p[c])
        .map((c) => c + " : " + p[c])
        .join("\n");
      MailApp.sendEmail(EMAIL_DESTINATAIRE, p._subject || "Nouvelle commande", corps);
    } catch (err) {
      // Quota Gmail dépassé : la commande est quand même dans le tableau.
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
