import { Cable, PenLine, Megaphone, LineChart, SlidersHorizontal, Store, ExternalLink } from "lucide-react";
import { useLang } from "@/lib/lang";
import { COMPANY_URL, PROJECTS_URL } from "@/lib/site";
import Section, { Reveal } from "./Section";

const ICONS = [Cable, PenLine, Megaphone, LineChart, SlidersHorizontal, Store];

const Services = () => {
  const { t } = useLang();
  const s = t.services;

  return (
    <Section id="services" eyebrow={s.eyebrow} title={s.title} text={s.text}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={item.title} delay={(i % 3) * 0.07} className="surface p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="surface mt-4 flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow !mb-1">{s.founderTitle}</p>
          <h3 className="font-display text-xl font-bold">{s.founderName}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.founderText}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
          <a href={PROJECTS_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
            {s.founderWork} <ExternalLink className="h-4 w-4" />
          </a>
          <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
            {s.founderCompany} <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
};

export default Services;
