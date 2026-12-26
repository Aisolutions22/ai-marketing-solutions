import { useState } from "react";
import { Send, TriangleAlert, Info } from "lucide-react";
import { useLang } from "@/lib/lang";
import { whatsappUrl } from "@/lib/site";
import {
  PRESETS,
  SCENARIOS,
  breakEvenCpa,
  compare,
  type Currency,
  type ScenarioKey,
  type StoreInputs,
} from "@/lib/growthModel";
import Section from "./Section";

type Field = keyof StoreInputs;

interface Range {
  min: number;
  max: number;
  step: number;
}

const PERCENT_FIELDS: Field[] = ["margin", "deliveryRate"];
const FIELD_ORDER: Field[] = ["adSpend", "cpa", "aov", "margin", "deliveryRate", "returnCost"];

const PERCENT_RANGES = {
  margin: { min: 10, max: 80, step: 1 },
  deliveryRate: { min: 40, max: 100, step: 1 },
};

const RANGES: Record<Currency, Record<Field, Range>> = {
  EGP: {
    adSpend: { min: 5000, max: 500000, step: 5000 },
    cpa: { min: 20, max: 1000, step: 5 },
    aov: { min: 100, max: 5000, step: 50 },
    returnCost: { min: 0, max: 200, step: 5 },
    ...PERCENT_RANGES,
  },
  SAR: {
    adSpend: { min: 1000, max: 100000, step: 1000 },
    cpa: { min: 5, max: 300, step: 5 },
    aov: { min: 50, max: 1500, step: 10 },
    returnCost: { min: 0, max: 100, step: 5 },
    ...PERCENT_RANGES,
  },
  USD: {
    adSpend: { min: 500, max: 50000, step: 500 },
    cpa: { min: 2, max: 150, step: 1 },
    aov: { min: 10, max: 500, step: 5 },
    returnCost: { min: 0, max: 30, step: 1 },
    ...PERCENT_RANGES,
  },
};

const UNITS: Record<"ar" | "en", Record<Currency, string>> = {
  ar: { EGP: "ج.م", SAR: "ر.س", USD: "$" },
  en: { EGP: "EGP", SAR: "SAR", USD: "USD" },
};

const MAX_CHALLENGE = 300;

const Calculator = () => {
  const { t, lang } = useLang();
  const c = t.calc;
  const [currency, setCurrency] = useState<Currency>("EGP");
  const [inputs, setInputs] = useState<StoreInputs>(PRESETS.EGP);
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("conservative");
  const [challenge, setChallenge] = useState("");

  const scenario = SCENARIOS[scenarioKey];
  const result = compare(inputs, scenario);
  const limit = breakEvenCpa(inputs);
  const unit = UNITS[lang][currency];
  const num = (n: number) => Math.round(n).toLocaleString("en-US");

  const Money = ({ value, signed = false }: { value: number; signed?: boolean }) => (
    <span>
      <span dir="ltr" className="num">
        {signed && value > 0 ? "+" : ""}
        {num(value)}
      </span>{" "}
      {unit}
    </span>
  );

  const pickCurrency = (next: Currency) => {
    setCurrency(next);
    setInputs(PRESETS[next]);
  };

  const setField = (field: Field, shown: number) => {
    const { max } = RANGES[currency][field];
    const safe = Number.isFinite(shown) ? Math.min(Math.max(shown, 0), max) : 0;
    setInputs((prev) => ({ ...prev, [field]: PERCENT_FIELDS.includes(field) ? safe / 100 : safe }));
  };

  const message = [
    c.message.header,
    "",
    ...FIELD_ORDER.map((field) => {
      const value = PERCENT_FIELDS.includes(field)
        ? `${Math.round(inputs[field] * 100)}%`
        : `${num(inputs[field])} ${currency}`;
      return `- ${c.inputs[field]}: ${value}`;
    }),
    "",
    `${c.message.result}: ${num(result.now.netProfit)} ${currency}`,
    `${c.message.projected}: ${num(result.withSystem.netProfit)} ${currency}`,
    `${c.message.scenario}: ${c.scenarios[scenarioKey]}`,
    ...(challenge.trim() ? [`${c.message.challenge}: ${challenge.trim()}`] : []),
  ].join("\n");

  const breakdown = [
    { label: c.fromAds, value: result.breakdown.ads, bar: "bg-violet-500" },
    { label: c.fromDelivery, value: result.breakdown.delivery, bar: "bg-sky-500" },
    { label: c.fromCustomers, value: result.breakdown.customers, bar: "bg-amber-500" },
  ];
  const biggest = Math.max(...breakdown.map((b) => Math.abs(b.value)), 1);

  const assumptions = [
    { label: c.assumption.cpaCut, value: `${Math.round(scenario.cpaCut * 100)}%` },
    { label: c.assumption.deliveryLift, value: `${Math.round(scenario.deliveryLift * 100)} ${c.points}` },
    { label: c.assumption.cartRecovery, value: `${Math.round(scenario.cartRecovery * 100)}%` },
    { label: c.assumption.repeatOrders, value: `${Math.round(scenario.repeatOrders * 100)}%` },
  ];

  const columns = [
    { title: c.today, outcome: result.now, highlight: false },
    { title: c.withSystem, outcome: result.withSystem, highlight: true },
  ];

  return (
    <Section id="calculator" tone="tint" eyebrow={c.eyebrow} title={c.title} text={c.text}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="surface p-5 sm:p-6 lg:sticky lg:top-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold">{c.yourNumbers}</h3>
            <div className="segmented" role="group" aria-label={c.currency}>
              {(Object.keys(PRESETS) as Currency[]).map((code) => (
                <button key={code} type="button" aria-pressed={code === currency} onClick={() => pickCurrency(code)}>
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-5">
            {FIELD_ORDER.map((field) => {
              const range = RANGES[currency][field];
              const isPercent = PERCENT_FIELDS.includes(field);
              const shown = isPercent ? Math.round(inputs[field] * 100) : inputs[field];
              const id = `calc-${field}`;
              return (
                <div key={field}>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor={id} className="text-sm font-medium">{c.inputs[field]}</label>
                    <span className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
                      <input
                        id={id}
                        type="number"
                        inputMode="decimal"
                        dir="ltr"
                        min={0}
                        max={range.max}
                        value={shown}
                        onChange={(e) => setField(field, e.target.valueAsNumber)}
                        onFocus={(e) => e.target.select()}
                        className="num w-24 rounded-lg border border-input bg-background px-2 py-1 text-end text-foreground"
                      />
                      <span className="w-8">{isPercent ? "%" : unit}</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    dir={t.dir}
                    min={range.min}
                    max={range.max}
                    step={range.step}
                    value={shown}
                    onChange={(e) => setField(field, Number(e.target.value))}
                    aria-label={c.inputs[field]}
                    className="mt-2 w-full accent-primary"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold">{c.scenario}</p>
              <div className="segmented" role="group" aria-label={c.scenario}>
                {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
                  <button key={key} type="button" aria-pressed={key === scenarioKey} onClick={() => setScenarioKey(key)}>
                    {c.scenarios[key]}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{c.assumptions}</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {assumptions.map((a) => (
                <li key={a.label} className="flex justify-between gap-3 rounded-lg bg-muted px-3 py-2 text-xs">
                  <span>{a.label}</span>
                  <span className="num shrink-0 font-semibold">{a.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {columns.map((col) => (
              <div key={col.title} className={`surface p-4 ${col.highlight ? "!border-primary ring-1 ring-primary" : ""}`}>
                <p className={`text-sm font-semibold ${col.highlight ? "text-primary" : "text-muted-foreground"}`}>{col.title}</p>
                <p className="mt-3 text-xs text-muted-foreground">{c.net}</p>
                <p className={`mt-1 font-display text-xl font-bold sm:text-2xl ${col.outcome.netProfit < 0 ? "text-destructive" : ""}`}>
                  <Money value={col.outcome.netProfit} />
                </p>
                <dl className="mt-3 space-y-1 border-t border-border pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">{c.delivered}</dt>
                    <dd className="num font-semibold">{num(col.outcome.delivered)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">{c.roas}</dt>
                    <dd className="num font-semibold" dir="ltr">{col.outcome.roas.toFixed(1)}x</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className={`rounded-2xl border p-4 text-sm ${inputs.cpa > limit ? "border-rose-300 bg-rose-50 text-rose-900" : "border-border bg-card"}`}>
            <p className="flex justify-between gap-3 font-semibold">
              <span>{c.breakEven}</span>
              <span className="shrink-0"><Money value={limit} /></span>
            </p>
            <p className="mt-2 flex gap-2 leading-relaxed">
              {inputs.cpa > limit ? <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /> : <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
              {limit <= 0 ? c.noMargin : inputs.cpa > limit ? c.overLimit : c.underLimit}
            </p>
          </div>

          <div className="ink rounded-2xl p-5 sm:p-6" aria-live="polite">
            <p className="text-sm text-white/60">{c.extra}</p>
            <p className="mt-1 font-display text-4xl font-bold text-emerald-300">
              <Money value={result.extraProfit} signed />
            </p>
            <p className="mt-4 text-xs text-white/50">{c.from}</p>
            <ul className="mt-2 space-y-3">
              {breakdown.map((b) => (
                <li key={b.label} className="text-sm">
                  <div className="flex justify-between gap-3">
                    <span>{b.label}</span>
                    <span className="shrink-0"><Money value={b.value} signed /></span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${b.bar}`} style={{ width: `${(Math.max(b.value, 0) / biggest) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/50">{c.disclaimer}</p>
          </div>

          <div className="surface p-5">
            <label htmlFor="calc-challenge" className="text-sm font-medium">{c.challenge}</label>
            <textarea
              id="calc-challenge"
              value={challenge}
              maxLength={MAX_CHALLENGE}
              onChange={(e) => setChallenge(e.target.value)}
              placeholder={c.challengePlaceholder}
              className="mt-2 h-20 w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">
              <Send className="h-5 w-5" />
              {c.send}
            </a>
            <p className="mt-2 text-center text-xs text-muted-foreground">{c.sendNote}</p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Calculator;
