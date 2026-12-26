import { Flame, PackageX, UserMinus, TrendingDown } from "lucide-react";
import { useLang } from "@/lib/lang";
import Section, { Reveal } from "./Section";

const ICONS = [Flame, PackageX, UserMinus, TrendingDown];

const Leaks = () => {
  const { t } = useLang();
  const l = t.leaks;

  return (
    <Section eyebrow={l.eyebrow} title={l.title} text={l.text}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {l.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={item.title} delay={i * 0.07} className="surface flex flex-col p-5">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <p className="mt-auto border-t border-border pt-3 text-sm leading-relaxed">
                <span className="font-semibold text-primary">{l.fixLabel} </span>
                {item.fix}
              </p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

export default Leaks;
