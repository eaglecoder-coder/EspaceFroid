import Header from "./components/Header";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Services from "./components/Services";
import About from "./components/About";
import WhyUs from "./components/WhyUs";
import Expertise from "./components/Expertise";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import CTASection from "./components/CTASection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

/**
 * ESPACE FROID YAMOUSSOUKRO — site vitrine
 * Landing page unique orientée conversion (devis / WhatsApp / appel).
 */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <About />
        <WhyUs />
        <Expertise />
        <Process />
        <Gallery />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
