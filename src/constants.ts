export const WILAYAS = [
  "01 - Adrar",
  "02 - Chlef",
  "03 - Laghouat",
  "04 - Oum El Bouaghi",
  "05 - Batna",
  "06 - Béjaïa",
  "07 - Biskra",
  "08 - Béchar",
  "09 - Blida",
  "10 - Bouira",
  "11 - Tamanrasset",
  "12 - Tébessa",
  "13 - Tlemcen",
  "14 - Tiaret",
  "15 - Tizi Ouzou",
  "16 - Alger",
  "17 - Djelfa",
  "18 - Jijel",
  "19 - Sétif",
  "20 - Saïda",
  "21 - Skikda",
  "22 - Sidi Bel Abbès",
  "23 - Annaba",
  "24 - Guelma",
  "25 - Constantine",
  "26 - Médéa",
  "27 - Mostaganem",
  "28 - M'Sila",
  "29 - Mascara",
  "30 - Ouargla",
  "31 - Oran",
  "32 - El Bayadh",
  "33 - Illizi",
  "34 - Bordj Bou Arreridj",
  "35 - Boumerdès",
  "36 - El Tarf",
  "37 - Tindouf",
  "38 - Tissemsilt",
  "39 - El Oued",
  "40 - Khenchela",
  "41 - Souk Ahras",
  "42 - Tipaza",
  "43 - Mila",
  "44 - Aïn Defla",
  "45 - Naâma",
  "46 - Aïn Témouchent",
  "47 - Ghardaïa",
  "48 - Relizane",
  "49 - El M'Ghair",
  "50 - El Meniaa",
  "51 - Ouled Djellal",
  "52 - Bordj Badji Mokhtar",
  "53 - Béni Abbès",
  "54 - Timimoun",
  "55 - Touggourt",
  "56 - Djanet",
  "57 - In Salah",
  "58 - In Guezzam",
];

export const BOOK_PRICE = 3500;

export const SHIPPING_DATA: Record<
  string,
  { domicile: number; bureau: number }
> = {
  "01 - Adrar": { domicile: 1100, bureau: 850 },
  "02 - Chlef": { domicile: 700, bureau: 400 },
  "03 - Laghouat": { domicile: 800, bureau: 450 },
  "04 - Oum El Bouaghi": { domicile: 700, bureau: 450 },
  "05 - Batna": { domicile: 700, bureau: 400 },
  "06 - Béjaïa": { domicile: 700, bureau: 400 },
  "07 - Biskra": { domicile: 700, bureau: 450 },
  "08 - Béchar": { domicile: 1000, bureau: 750 },
  "09 - Blida": { domicile: 500, bureau: 300 },
  "10 - Bouira": { domicile: 700, bureau: 400 },
  "11 - Tamanrasset": { domicile: 1100, bureau: 900 },
  "12 - Tébessa": { domicile: 800, bureau: 450 },
  "13 - Tlemcen": { domicile: 700, bureau: 450 },
  "14 - Tiaret": { domicile: 700, bureau: 400 },
  "15 - Tizi Ouzou": { domicile: 700, bureau: 400 },
  "16 - Alger": { domicile: 400, bureau: 250 },
  "17 - Djelfa": { domicile: 750, bureau: 450 },
  "18 - Jijel": { domicile: 700, bureau: 400 },
  "19 - Sétif": { domicile: 700, bureau: 400 },
  "20 - Saïda": { domicile: 700, bureau: 550 },
  "21 - Skikda": { domicile: 700, bureau: 450 },
  "22 - Sidi Bel Abbès": { domicile: 700, bureau: 400 },
  "23 - Annaba": { domicile: 700, bureau: 450 },
  "24 - Guelma": { domicile: 700, bureau: 500 },
  "25 - Constantine": { domicile: 700, bureau: 400 },
  "26 - Médéa": { domicile: 600, bureau: 300 },
  "27 - Mostaganem": { domicile: 700, bureau: 400 },
  "28 - M'Sila": { domicile: 700, bureau: 500 },
  "29 - Mascara": { domicile: 700, bureau: 450 },
  "30 - Ouargla": { domicile: 800, bureau: 500 },
  "31 - Oran": { domicile: 700, bureau: 400 },
  "32 - El Bayadh": { domicile: 900, bureau: 500 },
  "33 - Illizi": { domicile: 1200, bureau: 1100 },
  "34 - Bordj Bou Arreridj": { domicile: 700, bureau: 500 },
  "35 - Boumerdès": { domicile: 600, bureau: 300 },
  "36 - El Tarf": { domicile: 700, bureau: 450 },
  "37 - Tindouf": { domicile: 1300, bureau: 850 },
  "38 - Tissemsilt": { domicile: 700, bureau: 400 },
  "39 - El Oued": { domicile: 700, bureau: 550 },
  "40 - Khenchela": { domicile: 700, bureau: 450 },
  "41 - Souk Ahras": { domicile: 700, bureau: 400 },
  "42 - Tipaza": { domicile: 600, bureau: 400 },
  "43 - Mila": { domicile: 700, bureau: 400 },
  "44 - Aïn Defla": { domicile: 700, bureau: 400 },
  "45 - Naâma": { domicile: 900, bureau: 650 },
  "46 - Aïn Témouchent": { domicile: 700, bureau: 450 },
  "47 - Ghardaïa": { domicile: 800, bureau: 450 },
  "48 - Relizane": { domicile: 700, bureau: 400 },
  "49 - El M'Ghair": { domicile: 800, bureau: 0 },
  "50 - El Meniaa": { domicile: 1000, bureau: 700 },
  "51 - Ouled Djellal": { domicile: 800, bureau: 600 },
  "52 - Bordj Badji Mokhtar": { domicile: 0, bureau: 0 },
  "53 - Béni Abbès": { domicile: 1200, bureau: 0 },
  "54 - Timimoun": { domicile: 1000, bureau: 750 },
  "55 - Touggourt": { domicile: 800, bureau: 550 },
  "56 - Djanet": { domicile: 0, bureau: 0 },
  "57 - In Salah": { domicile: 1000, bureau: 1000 },
  "58 - In Guezzam": { domicile: 0, bureau: 0 },
};

export const getShippingPrice = (wilaya: string, type: string): number => {
  if (!wilaya || !SHIPPING_DATA[wilaya]) return 0;
  const data = SHIPPING_DATA[wilaya];
  return type === "Bureau" ? data.bureau : data.domicile;
};

// Nombre de wilayas réellement desservies (au moins un mode > 0 DA).
export const DELIVERABLE_WILAYAS = WILAYAS.filter((w) => {
  const d = SHIPPING_DATA[w];
  return d && (d.domicile > 0 || d.bureau > 0);
}).length;

// Frais de livraison les plus bas proposés (affiché en toute transparence).
export const MIN_SHIPPING = Math.min(
  ...Object.values(SHIPPING_DATA)
    .flatMap((d) => [d.domicile, d.bureau])
    .filter((p) => p > 0)
);

const NBSP = String.fromCharCode(160);
export const formatDA = (n: number) =>
  Math.round(n).toLocaleString("fr-FR").replace(/\s/g, NBSP) + NBSP + "DA";

// Images optimisées (WebP) générées à partir des JPG d'origine dans /public.
export const IMAGES = {
  couverture: "/couverture.webp",
  livre: "/livre-2026.webp",
  page1: "/page1.webp",
  page2: "/page2.webp",
  page3: "/page3.webp",
  page4: "/page4.webp",
  chapitre: "/livre-ouvert.webp",
};

export const GALLERY = [
  {
    src: IMAGES.livre,
    thumb: "/livre-2026-thumb.webp",
    caption: "Couverture — 2e édition 2026",
    alt: "Couverture de la 2e édition 2026 du Guide des médicaments en Algérie, Dr Nadine Chabane : plus de 1 500 DCI et 4 000 spécialités",
  },
  {
    src: IMAGES.page1,
    thumb: "/page1-thumb.webp",
    caption: "Ch. 01 · Douleur et anesthésie locale",
    alt: "Page 53 : tableaux du kétoprofène, du dexkétoprofène et du diclofénac",
  },
  {
    src: IMAGES.page2,
    thumb: "/page2-thumb.webp",
    caption: "Ch. 05 · Cancérologie et hémopathies malignes",
    alt: "Page 150 : bortézomib, carfilzomib, ixazomib, enzymes et radio-isotopes",
  },
  {
    src: IMAGES.page3,
    thumb: "/page3-thumb.webp",
    caption: "Ch. 08 · Diabètes et métabolisme glucidique",
    alt: "Page 211 : spécialités à base de chlorhydrate de metformine",
  },
  {
    src: IMAGES.page4,
    thumb: "/page4-thumb.webp",
    caption: "Ch. 14 · Immunologie et allergologie",
    alt: "Page 314 : inhibiteurs de JAK, aprémilast, inhibiteurs de la C1-estérase",
  },
  {
    src: IMAGES.chapitre,
    thumb: "/livre-ouvert-thumb.webp",
    caption: "Ch. 23 · Rhumatologie",
    alt: "Page d'ouverture du chapitre 23, Rhumatologie",
  },
];

// Chapitres visibles dans les extraits, avec leur code couleur d'origine.
export const CHAPTERS = [
  { n: "01", name: "Douleur et anesthésie locale", color: "#e39b94" },
  { n: "05", name: "Cancérologie et hémopathies malignes", color: "#8e44ad" },
  { n: "08", name: "Diabètes et métabolisme glucidique", color: "#3d5f17" },
  { n: "14", name: "Immunologie et allergologie", color: "#f3b65a" },
  { n: "23", name: "Rhumatologie", color: "#be0000" },
];

// Avis lecteurs : captures de messages reçus, publiées telles quelles
// (fichiers dans /public/avis, du plus parlant au plus court).
const REVIEW_DATA: [number, string][] = [
  [1600, "Message de Ryma : « ce livre correspond exactement à ce que je cherchais, c'est clair, concis, bien organisé »"],
  [1193, "Message d'un lecteur : « grâce à votre livre, j'ai gagné beaucoup de temps »"],
  [1379, "Message d'une lectrice : « Je suis médecin spécialiste, et ça fait longtemps que je cherche un document pareil »"],
  [1349, "Message d'un lecteur : « le meilleur ouvrage que j'ai reçu de toute ma vie », une aide considérable en stage pratique"],
  [1426, "Message d'une lectrice : « En tant que consœur pharmacienne, je suis profondément admiratif du travail accompli »"],
  [1231, "Message d'un lecteur : « Ça m'a vraiment été indispensable en tant qu'étudiant en pharmacie »"],
  [852, "Message d'une lectrice : « Excellent ouvrage. C'est exactement ce que je cherchais »"],
  [1266, "Message d'une lectrice : « j'ai bien reçu ma commande, le guide est juste magnifique »"],
  [1213, "Message de Fatma : « J'ai reçu ma commande, elle est magnifique », avec une photo du livre"],
  [1309, "Message de Meriem avec une photo du livre reçu et ses remerciements"],
  [1117, "Message en arabe saluant le guide, avec une photo de la 2e édition"],
  [458, "Message d'une lectrice : « oui j'ai reçu le livre, il est magnifique, merci beaucoup »"],
  [1600, "Message de Ryma : « Si j'avais ça à l'internat j'aurais beaucoup moins galéré avec les médicaments »"],
  [1262, "Message d'une lectrice : « C captivant, chapeau ! Une vie pleine de réussite »"],
  [1408, "Message d'une lectrice : « J'ai reçu mon livre, trop contente », « c'est ce qu'il me fallait vraiment »"],
  [1071, "Message d'un lecteur : « Merci pour l'effort et le temps consacré pour cette première édition »"],
  [1261, "Message de Kamila avec une photo du livre reçu"],
  [787, "Message de Fetah : « Oui parfaitement, le guide est 👌 »"],
];

export const REVIEWS = REVIEW_DATA.map(([h, alt], i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    src: `/avis/avis-${n}.webp`,
    thumb: `/avis/avis-${n}-thumb.webp`,
    width: 720,
    height: h,
    alt,
  };
});

// Citations mises en avant (texte exact des messages), avec l'index de la capture.
export const FEATURED_QUOTES = [
  {
    quote:
      "Ça fait un bon moment que je cherche un livre qui contient une liste plus ou moins complète des médicaments disponibles en Algérie et ce livre correspond exactement à ce que je cherchais, c'est clair, concis, bien organisé.",
    author: "Ryma",
    role: "Message reçu sur Instagram",
    review: 0,
  },
  {
    quote: "Je suis médecin spécialiste. Et ça fait longtemps que je cherche un document pareil.",
    author: "Médecin spécialiste",
    role: "Message reçu sur Instagram",
    review: 2,
  },
  {
    quote: "Ça m'a vraiment été indispensable en tant qu'étudiant en pharmacie.",
    author: "Étudiant en pharmacie",
    role: "Message reçu sur Instagram",
    review: 5,
  },
];

// Commande par message (WhatsApp, Messenger, Instagram).
export const CONTACT = {
  whatsapp: "213783214895", // format international, sans + ni espaces
  messenger: "61585271442148", // identifiant de la page / du profil Facebook
  instagram: "drnadinechabane",
};

export type OrderDraft = {
  nom?: string;
  telephone?: string;
  wilaya?: string;
  commune?: string;
  adresse?: string;
  mode?: string;
  qty?: number;
  shipping?: number;
  total?: number;
};

/** Message de commande envoyé sur WhatsApp / Messenger / Instagram, rempli à partir du formulaire. */
export const buildOrderMessage = (d: OrderDraft = {}) => {
  const qty = d.qty ?? 1;
  const lines = [
    "Bonjour Dr Nadine, je souhaite commander le Guide des médicaments en Algérie (2e édition 2026).",
    "",
    `Nom et prénom : ${d.nom?.trim() || ""}`,
    `Téléphone : ${d.telephone || ""}`,
    `Wilaya : ${d.wilaya || ""}`,
    `Commune : ${d.commune?.trim() || ""}`,
  ];
  if (d.adresse?.trim()) lines.push(`Adresse : ${d.adresse.trim()}`);
  lines.push(
    `Livraison : ${d.mode === "Bureau" ? "stop desk" : d.mode === "Domicile" ? "à domicile" : "à domicile / stop desk"}`,
    `Quantité : ${qty}`
  );
  if (d.shipping && d.total) {
    lines.push(
      "",
      `Livre : ${qty} × ${formatDA(BOOK_PRICE)} = ${formatDA(qty * BOOK_PRICE)}`,
      `Frais de livraison : ${formatDA(d.shipping)}`,
      `Total à payer à la livraison : ${formatDA(d.total)}`
    );
  }
  return lines.join("\n");
};

export const CHANNELS = {
  whatsapp: (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
  messenger: (text: string) => `https://m.me/${CONTACT.messenger}?text=${encodeURIComponent(text)}`,
  instagram: () => `https://ig.me/m/${CONTACT.instagram}`,
};
