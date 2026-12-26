import { Check, Calculator, PlayCircle } from "lucide-react";
import { useLang } from "@/lib/lang";
import { scrollToId } from "@/lib/site";
import ControlRoom from "./ControlRoom";

const Hero = () => {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section className="relative overflow-hidden pt-16">
      <div className="hero-backdrop" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-20">
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1
            className={`font-display text-[2.4rem] font-bold sm:text-[3rem] ${
              t.dir === "rtl" ? "leading-[1.4] lg:text-[3.4rem]" : "leading-[1.2] lg:text-[2.9rem]"
            }`}
          >
            {h.title}
            <span className="block text-primary">{h.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{h.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => scrollToId("calculator")} className="btn-primary">
              <Calculator className="h-5 w-5" />
              {h.primary}
            </button>
            <button type="button" onClick={() => scrollToId("demo")} className="btn-ghost">
              <PlayCircle className="h-5 w-5" />
              {h.secondary}
            </button>
          </div>

          <ul className="mt-7 flex flex-col gap-2 text-sm text-muted-foreground">
            {h.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ControlRoom />
      </div>
    </section>
  );
};

export default Hero;
