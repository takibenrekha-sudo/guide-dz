import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { Anatomy, Audiences, Organisation, Stats } from "./components/Content";
import Flipbook from "./components/Flipbook";
import Faq from "./components/Faq";
import Reviews from "./components/Reviews";
import OrderSection from "./components/OrderSection";
import ThankYou from "./components/ThankYou";
import Footer from "./components/Footer";
import MobileCtaBar from "./components/MobileCtaBar";
import { THANK_YOU_PATH, loadOrder, saveOrder, type ConfirmedOrder } from "./order";

const onThankYouPath = () => window.location.pathname.replace(/\/$/, "") === THANK_YOU_PATH;

export default function App() {
  // Page /merci : affichée par-dessus la page de vente, qui reste chargée (et garde le formulaire rempli).
  const [order, setOrder] = useState<ConfirmedOrder | null>(() => (onThankYouPath() ? loadOrder() : null));
  const wasOnThankYou = useRef(false);

  useEffect(() => {
    // /merci ouvert sans commande en mémoire (lien partagé, autre onglet) : retour à l'accueil.
    if (onThankYouPath() && !loadOrder()) window.history.replaceState(null, "", "/");
    const onPop = () => setOrder(onThankYouPath() ? loadOrder() : null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    // Défilement géré ici : celui du navigateur interromprait le nôtre.
    window.history.scrollRestoration = "manual";
    if (order) {
      // Deux fois : le navigateur peut réajuster le défilement juste après l'échange de contenu.
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
    // Retour depuis /merci : on revient directement au formulaire.
    else if (wasOnThankYou.current)
      document.getElementById("commander")?.scrollIntoView({ behavior: "instant", block: "start" });
    wasOnThankYou.current = !!order;
  }, [order]);

  const confirm = (o: ConfirmedOrder) => {
    saveOrder(o);
    if (!onThankYouPath()) window.history.pushState(null, "", THANK_YOU_PATH);
    setOrder(o);
  };

  return (
    <>
      {order && <ThankYou order={order} onEdit={() => window.history.back()} />}
      <div hidden={!!order}>
        <a
          href="#commander"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au formulaire de commande
        </a>
        <Header />
        <main>
          <Hero />
          <Stats />
          <Anatomy />
          <Organisation />
          <Audiences />
          <Flipbook />
          <Reviews />
          <Faq />
          <OrderSection onConfirmed={confirm} />
        </main>
        <Footer />
        <MobileCtaBar />
      </div>
    </>
  );
}
