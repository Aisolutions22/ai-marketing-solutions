import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, RotateCcw, Workflow, X } from "lucide-react";
import { useLang } from "@/lib/lang";
import { PRESETS, breakEvenCpa } from "@/lib/growthModel";

type Decision = "pending" | "approved" | "rejected";

interface Ad {
  spend: number;
  cpa: number;
}

/** Sample day for a store on the EGP preset of the calculator. */
const BEFORE: Ad[] = [
  { spend: 600, cpa: 128 },
  { spend: 450, cpa: 171 },
  { spend: 600, cpa: 265 },
];

/** The losing ad is paused; the winner gets its budget at a slightly higher cost per order. */
const AFTER: Ad[] = [
  { spend: 1200, cpa: 140 },
  { spend: 450, cpa: 171 },
  { spend: 0, cpa: 265 },
];

const BREAK_EVEN = breakEvenCpa(PRESETS.EGP);

const summarise = (ads: Ad[]) => {
  const spend = ads.reduce((sum, a) => sum + a.spend, 0);
  const orders = ads.reduce((sum, a) => sum + a.spend / a.cpa, 0);
  return { spend, orders, profit: orders * BREAK_EVEN - spend };
};

const ControlRoom = () => {
  const { t } = useLang();
  const r = t.room;
  const [decision, setDecision] = useState<Decision>("pending");
  const ads = decision === "approved" ? AFTER : BEFORE;
  const day = summarise(ads);
  const money = (n: number) => `${Math.round(n).toLocaleString("en-US")} ${r.currency}`;

  const status = (ad: Ad, index: number) => {
    if (ad.spend === 0) return { label: r.stopped, className: "bg-white/10 text-white/60" };
    if (decision === "approved" && index === 0) return { label: r.scaled, className: "bg-emerald-400/15 text-emerald-300" };
    if (ad.cpa > BREAK_EVEN) return { label: r.losing, className: "bg-rose-400/15 text-rose-300" };
    if (ad.cpa > BREAK_EVEN * 0.75) return { label: r.tight, className: "bg-amber-400/15 text-amber-300" };
    return { label: r.winning, className: "bg-emerald-400/15 text-emerald-300" };
  };

  return (
    <div id="demo" className="ink scroll-mt-20 rounded-3xl p-4 shadow-2xl sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold">{r.title}</h2>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/70">{r.badge}</span>
      </div>
      <p className="mt-1 text-sm text-white/60">{r.subtitle}</p>

      <div className="mt-4 rounded-2xl bg-white/5 p-4">
        <p className="text-xs text-white/60">{r.profit}</p>
        <motion.p
          key={decision}
          initial={{ opacity: 0.3, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="num mt-1 text-4xl font-bold text-emerald-300"
          aria-live="polite"
        >
          {money(day.profit)}
        </motion.p>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
          <div>
            <dt className="text-white/50">{r.spend}</dt>
            <dd className="num mt-0.5 text-sm">{money(day.spend)}</dd>
          </div>
          <div>
            <dt className="text-white/50">{r.orders}</dt>
            <dd className="num mt-0.5 text-sm">{Math.round(day.orders)}</dd>
          </div>
          <div>
            <dt className="text-white/50">{r.breakEven}</dt>
            <dd className="num mt-0.5 text-sm">{money(BREAK_EVEN)}</dd>
          </div>
        </dl>
      </div>

      <p className="mt-4 text-xs text-white/50">{r.adsTitle}</p>
      <ul className="mt-2 space-y-1.5">
        {ads.map((ad, i) => {
          const s = status(ad, i);
          return (
            <li key={r.ads[i]} className="flex items-center justify-between gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm">
              <span className="min-w-0 truncate">{r.ads[i]}</span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="num text-xs text-white/60" title={r.cpa}>{money(ad.cpa)}</span>
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${s.className}`}>{s.label}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 rounded-2xl border border-amber-300/30 bg-amber-300/5 p-3">
        <p className="flex items-center gap-2 text-xs font-semibold text-amber-200">
          <Bot className="h-4 w-4" />
          {r.queue}
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={decision} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="mt-2 text-sm leading-relaxed">
              {decision === "pending" ? r.proposal : decision === "approved" ? r.approved : r.rejected}
            </p>
            <div className="mt-3 flex gap-2">
              {decision === "pending" ? (
                <>
                  <button
                    type="button"
                    onClick={() => setDecision("approved")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-300"
                  >
                    <Check className="h-4 w-4" />
                    {r.approve}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision("rejected")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                    {r.reject}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setDecision("pending")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  {r.reset}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-white/50">
        <Workflow className="h-3.5 w-3.5" />
        {r.logTitle}
      </p>
      <ul className="mt-1.5 space-y-1 text-xs text-white/70">
        {r.log.map((entry) => (
          <li key={entry.time} className="flex gap-3">
            <span className="num text-white/40">{entry.time}</span>
            <span>{entry.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ControlRoom;
