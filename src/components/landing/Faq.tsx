import { Plus } from "lucide-react";
import { useLang } from "@/lib/lang";
import Section from "./Section";

const Faq = () => {
  const { t } = useLang();
  const f = t.faq;

  return (
    <Section id="faq" eyebrow={f.eyebrow} title={f.title}>
      <div className="max-w-3xl space-y-3">
        {f.items.map((item) => (
          <details key={item.q} className="surface group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
              {item.q}
              <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
};

export default Faq;
