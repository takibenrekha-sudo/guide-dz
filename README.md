# Guide des Médicaments en Algérie — landing page

## Comment fonctionne une commande

1. Le client remplit le formulaire (nom, téléphone, wilaya, commune, adresse ou bureau de retrait, quantité) et appuie sur **Valider ma commande**.
2. Un numéro de commande est créé (`DZ-12345`) et la commande part **par e-mail** à Dr Nadine Chabane via Formspree (`src/order.ts`, formulaire `xgovnlwy` ; l'adresse de réception se règle sur formspree.io).
3. Le client arrive sur la page **/merci** (« Commande enregistrée ! ») : c'est là que part l'événement `Lead` du pixel.
4. Il confirme sa commande sur **WhatsApp**, **Messenger** ou **Instagram** : la conversation s'ouvre avec la commande déjà rédigée (numéro, coordonnées, quantité, frais de livraison, total).
   - WhatsApp (et Messenger, s'il le permet) : le message est pré-rempli, le client n'a qu'à appuyer sur Envoyer.
   - Instagram : le message est copié automatiquement, le client le colle dans la conversation.

Chaque commande est aussi ajoutée à un Google Sheets (voir plus bas). Si elle n'a pu partir nulle part (pas de réseau, services indisponibles), la page /merci demande au client d'envoyer sa commande par message.
S'il revient modifier sa commande, elle garde son numéro et un nouvel e-mail part avec la mention « modifiée ».
Le site ne stocke rien sur un serveur : la commande n'est gardée que dans l'onglet du client, pour la page /merci.

## Recevoir les commandes dans Google Sheets (sans limite)

Formspree gratuit s'arrête à 50 commandes par mois. Chaque commande part donc aussi vers un Google Sheets :

1. Créer un Google Sheets vide (par exemple « Commandes guide-dz »).
2. Menu **Extensions → Apps Script**, effacer le code, coller le contenu de `google-apps-script/commandes.gs`.
   Mettre l'adresse qui doit recevoir les e-mails dans `EMAIL_DESTINATAIRE` (Gmail : 100 e-mails par jour au maximum ; au-delà, la commande est quand même dans le tableau).
3. **Déployer → Nouveau déploiement**, type **Application Web** : « Exécuter en tant que : Moi », « Qui a accès : Tout le monde ». Autoriser l'accès demandé par Google.
4. Copier l'adresse de l'application Web (elle finit par `/exec`) dans `GOOGLE_SHEET_URL`, dans `src/order.ts`, puis mettre le site en ligne.

Si le script est modifié plus tard : **Déployer → Gérer les déploiements → Modifier → Nouvelle version** (l'adresse ne change pas).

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

- ID du pixel : `1223184783296170`, dans `index.html` (code de base : `PageView` à chaque visite).
- Événements envoyés depuis `src/pixel.ts` :
  - `InitiateCheckout` : le visiteur commence à remplir le formulaire ;
  - `Lead` (« Prospect » dans le Gestionnaire de publicités) : au clic sur « Valider ma commande » (formulaire correct),
    avant la confirmation par message, avec le montant en DZD. C'est l'événement de conversion à choisir dans les campagnes.
    Il part pendant que le client est encore sur le site, et non au moment où WhatsApp s'ouvre
    (la page se ferme alors trop vite pour que Meta le reçoive). Rappelé à l'affichage de /merci par sécurité.
  - `Purchase` (« Achat ») : en même temps que `Lead`, avec le total de la commande en DZD et le numéro de commande
    comme identifiant d'événement (une seule fois par commande, même si la page est rechargée).
    C'est l'événement à choisir pour une campagne « Ventes ».
  - `Contact` : le client clique « Confirmer sur WhatsApp / Messenger / Instagram » (Meta peut en perdre une partie).
- Correspondance avancée : avec `Lead`, `Purchase` et `Contact`, le Pixel reçoit le téléphone du client (format 213…), sa commune
  et le pays (dz), qu'il chiffre (SHA-256) avant l'envoi, pour que Meta reconnaisse mieux les clients venus des pubs.
- `InitiateCheckout` n'est envoyé qu'une fois par visite, `Lead` une fois par commande (identifiant d'événement = numéro de commande).
- La page /merci a sa propre adresse : on peut aussi créer une conversion personnalisée « l'URL contient /merci ».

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
