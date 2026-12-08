# Guide des Médicaments en Algérie — landing page

## Comment fonctionne une commande

1. Le client remplit le formulaire (nom, téléphone, wilaya, commune, adresse, mode de livraison, quantité).
2. Il choisit **WhatsApp**, **Messenger** ou **Instagram**.
3. La conversation s'ouvre avec la commande déjà rédigée à partir du formulaire (coordonnées, quantité, frais de livraison, total).
   - WhatsApp (et Messenger, s'il le permet) : le message est pré-rempli, le client n'a qu'à appuyer sur Envoyer.
   - Instagram : le message est copié automatiquement, le client le colle dans la conversation.
4. La suite (confirmation, expédition) se fait directement avec l'administrateur dans la conversation.

Aucun e-mail n'est envoyé et aucune donnée n'est stockée par le site.

## Modifier les comptes de réception

Dans `src/constants.ts`, objet `CONTACT` :

```ts
export const CONTACT = {
  whatsapp: "213783214895", // format international, sans + ni espaces
  messenger: "61585271442148", // identifiant de la page / du profil Facebook
  instagram: "drnadinechabane",
};
```

Le texte du message se règle dans `buildOrderMessage`, juste en dessous.

## Pixel Meta (publicités Facebook / Instagram)

- ID du pixel : `936371072860580`, dans `index.html` (code de base : `PageView` à chaque visite).
- Événements envoyés depuis `src/pixel.ts` :
  - `InitiateCheckout` : le visiteur commence à remplir le formulaire ;
  - `Lead` : il envoie sa commande sur WhatsApp, Messenger ou Instagram (formulaire valide), avec le montant en DZD.
    C'est l'événement de conversion à choisir dans les campagnes.
- Chaque événement n'est envoyé qu'une fois par visite.

## Prix et livraison

- Prix du livre : `BOOK_PRICE` dans `src/constants.ts`.
- Frais par wilaya et par mode (domicile / stop desk) : `SHIPPING_DATA`. Un tarif à `0` rend le mode indisponible pour cette wilaya.
- Bureaux de retrait (stop desk) : `src/stopDesks.ts`, classés par numéro de wilaya. Un seul bureau s'affiche d'office ; s'il y en a plusieurs, le client choisit le sien. Le bureau choisi est ajouté au message de commande.

## Lancer le site

```bash
npm install
npm run dev      # développement sur http://localhost:3000
npm run build    # version de production dans dist/
```
