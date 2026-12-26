import { Calculator, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/lang";
import { scrollToId, whatsappUrl } from "@/lib/site";
import { Reveal } from "./Section";

const FinalCta = () => {
  const { t } = useLang();
  const f = t.final;

  return (
    <section id="contact" className="ink scroll-mt-16">
      <Reveal className="section-container text-center">
        <h2 className="font-display text-[1.875rem] font-bold leading-[1.45] md:text-[3rem]">{f.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">{f.text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={whatsappUrl(f.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-emerald-400 !text-emerald-950">
            <MessageCircle className="h-5 w-5" />
            {f.primary}
          </a>
          <button type="button" onClick={() => scrollToId("calculator")} className="btn-ghost !border-white/25 !text-white hover:!bg-white/10">
            <Calculator className="h-5 w-5" />
            {f.secondary}
          </button>
        </div>
      </Reveal>
    </section>
  );
};

export default FinalCta;
