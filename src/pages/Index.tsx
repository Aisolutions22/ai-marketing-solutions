import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Calculator as CalculatorIcon, MessageCircle } from "lucide-react";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Leaks from "@/components/landing/Leaks";
import HowItWorks from "@/components/landing/HowItWorks";
import OrderJourney from "@/components/landing/OrderJourney";
import Calculator from "@/components/landing/Calculator";
import Services from "@/components/landing/Services";
import StartSteps from "@/components/landing/StartSteps";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import { useLang } from "@/lib/lang";
import { scrollToId, whatsappUrl } from "@/lib/site";

const Index = () => {
  const { t } = useLang();
  const { hash } = useLocation();

  // Links such as /#contact from other pages land on the right section.
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => scrollToId(hash.slice(1)));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Leaks />
        <HowItWorks />
        <OrderJourney />
        <Calculator />
        <Services />
        <StartSteps />
        <Faq />
        <FinalCta />
      </main>
      <Footer />

      {/* Always-reachable actions on phones */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
        <button type="button" onClick={() => scrollToId("calculator")} className="btn-ghost flex-1 whitespace-nowrap !px-2 !py-2.5 text-sm">
          <CalculatorIcon className="h-4 w-4 shrink-0 max-[359px]:hidden" />
          {t.nav.calculator}
        </button>
        <a href={whatsappUrl(t.final.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 whitespace-nowrap !px-2 !py-2.5 text-sm">
          <MessageCircle className="h-4 w-4 shrink-0 max-[359px]:hidden" />
          {t.nav.cta}
        </a>
      </div>
    </div>
  );
};

export default Index;
