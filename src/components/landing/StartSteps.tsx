import { useLang } from "@/lib/lang";
import Section, { Reveal } from "./Section";

const StartSteps = () => {
  const { t } = useLang();
  const s = t.start;

  return (
    <Section id="start" tone="tint" eyebrow={s.eyebrow} title={s.title}>
      <ol className="grid gap-4 md:grid-cols-3">
        {s.steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.08} className="surface h-full p-6">
              <span className="num inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default StartSteps;
