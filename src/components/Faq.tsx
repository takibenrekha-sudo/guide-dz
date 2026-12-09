import { Plus } from "lucide-react";
import { DELIVERABLE_WILAYAS, MIN_SHIPPING, formatDA } from "../constants";

const FAQ = [
  {
    q: "Comment se passe le paiement ?",
    a: "Vous payez en espèces, à la réception du colis. Aucun paiement en ligne, aucune carte bancaire demandée.",
  },
  {
    q: "Comment se passe la commande ?",
    a: "Remplissez le formulaire et validez : votre commande est enregistrée. Confirmez-la ensuite sur WhatsApp, Messenger ou Instagram : la conversation s'ouvre avec votre commande déjà rédigée (vos coordonnées, la quantité et le total). Il suffit de l'envoyer, et nous la confirmons avec vous directement dans la conversation.",
  },
  {
    q: "Combien coûte la livraison ?",
    a: `Les frais dépendent de votre wilaya et du mode choisi (domicile ou stop desk), à partir de ${formatDA(
      MIN_SHIPPING
    )}. Le montant exact s'affiche dès que vous sélectionnez votre wilaya, avant toute confirmation.`,
  },
  {
    q: "Livrez-vous dans ma wilaya ?",
    a: `La livraison est assurée par Parkers dans ${DELIVERABLE_WILAYAS} wilayas. Si un mode de livraison n'est pas disponible chez vous, le formulaire vous l'indique immédiatement.`,
  },
  {
    q: "Que contient chaque fiche médicament ?",
    a: "La DCI, le nom de marque, la forme pharmaceutique, le dosage, le conditionnement et le laboratoire détenteur de la décision d'enregistrement — toujours dans le même ordre.",
  },
  {
    q: "Le guide couvre-t-il seulement le marché algérien ?",
    a: "Il couvre principalement les médicaments de la nomenclature algérienne, et inclut aussi des DCI pas encore commercialisées localement pour suivre les nouveautés thérapeutiques.",
  },
  {
    q: "Quel est le format du livre ?",
    a: "Grand format A4 pour une meilleure lisibilité des tableaux, imprimé en recto-verso : 322 pages réparties en 26 classes thérapeutiques.",
  },
  {
    q: "Puis-je commander plusieurs exemplaires ?",
    a: "Oui, jusqu'à 20 exemplaires par commande — pratique pour un groupe d'étudiants. Ajustez simplement la quantité dans le récapitulatif.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 grid-cols-1 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Questions</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
            Tout ce qu'il faut savoir <span className="italic">avant de commander.</span>
          </h2>
        </div>

        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {FAQ.map((item, i) => (
            <details key={item.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium text-ink">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:border-teal group-open:text-teal">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
