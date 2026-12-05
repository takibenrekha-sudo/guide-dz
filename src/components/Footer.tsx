import { Logo } from "./Header";
import { CHANNELS, buildOrderMessage } from "../constants";
import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "./BrandIcons";

const SOCIAL = [
  { name: "WhatsApp", href: CHANNELS.whatsapp(buildOrderMessage()), Icon: WhatsAppIcon },
  { name: "Messenger", href: CHANNELS.messenger(buildOrderMessage()), Icon: MessengerIcon },
  { name: "Instagram", href: CHANNELS.instagram(), Icon: InstagramIcon },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-28 text-white lg:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              L'ouvrage de référence du médicament en Algérie, par Dr Nadine Chabane, pharmacienne. Pour les étudiants et les
              professionnels de santé.
            </p>
            <ul className="mt-6 flex gap-3">
              {SOCIAL.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Commander sur ${name}`}
                    className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Pied de page" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            <a href="#contenu" className="hover:text-white">Contenu</a>
            <a href="#extraits" className="hover:text-white">Extraits</a>
            <a href="#avis" className="hover:text-white">Avis</a>
            <a href="#faq" className="hover:text-white">Questions</a>
            <a href="#commander" className="font-semibold text-lime hover:text-white">Commander</a>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Guide des Médicaments en Algérie. Tous droits réservés.</p>
          <p>Paiement à la livraison · Expédition Parkers</p>
        </div>
      </div>
    </footer>
  );
}
