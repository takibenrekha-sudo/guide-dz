import Header from "./components/Header";
import Hero from "./components/Hero";
import { Anatomy, Audiences, Organisation, Stats } from "./components/Content";
import Flipbook from "./components/Flipbook";
import Faq from "./components/Faq";
import Reviews from "./components/Reviews";
import OrderSection from "./components/OrderSection";
import Footer from "./components/Footer";
import MobileCtaBar from "./components/MobileCtaBar";

export default function App() {
  return (
    <>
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
        <OrderSection />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
