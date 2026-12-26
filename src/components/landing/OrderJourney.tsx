import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Eye, Megaphone, MessageSquareText, PackageCheck, Repeat, ShoppingCart, Store, UserCheck, Workflow } from "lucide-react";
import { useLang } from "@/lib/lang";
import Section from "./Section";

const ICONS = [Megaphone, Store, ShoppingCart, MessageSquareText, PackageCheck, Repeat];

const OrderJourney = () => {
  const { t } = useLang();
  const j = t.journey;
  const [active, setActive] = useState(0);
  const stage = j.stages[active];

  const rows = [
    { Icon: Workflow, label: j.autoLabel, text: stage.auto, chip: "bg-sky-100 text-sky-800" },
    { Icon: Bot, label: j.aiLabel, text: stage.ai, chip: "bg-violet-100 text-violet-800" },
    { Icon: UserCheck, label: j.humanLabel, text: stage.human, chip: "bg-amber-100 text-amber-900" },
  ];

  return (
    <Section eyebrow={j.eyebrow} title={j.title} text={j.text}>
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-6" role="tablist">
        {j.stages.map((s, i) => {
          const Icon = ICONS[i];
          const selected = i === active;
          return (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-sm font-medium transition-colors ${
                selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <Icon className="h-5 w-5" />
              {s.name}
            </button>
          );
        })}
      </div>

      <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface mt-4 p-6" role="tabpanel">
        <div className="grid gap-4 md:grid-cols-3">
          {rows.map((row) => (
            <div key={row.label}>
              <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${row.chip}`}>
                <row.Icon className="h-3.5 w-3.5" />
                {row.label}
              </span>
              <p className="mt-2 leading-relaxed">{row.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-sm">
          <Eye className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">{j.watchLabel}:</span>
          <span className="font-semibold">{stage.watch}</span>
        </p>
      </motion.div>
    </Section>
  );
};

export default OrderJourney;
