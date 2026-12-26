import { Bot, UserCheck, Workflow, Plug, ArrowDown, ArrowRight, ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/lang";
import type { Actor } from "@/content/copy";
import Section, { Reveal } from "./Section";

const ACTORS: Record<Actor, { Icon: typeof Bot; chip: string; bar: string }> = {
  auto: { Icon: Workflow, chip: "bg-sky-100 text-sky-800", bar: "bg-sky-500" },
  ai: { Icon: Bot, chip: "bg-violet-100 text-violet-800", bar: "bg-violet-500" },
  human: { Icon: UserCheck, chip: "bg-amber-100 text-amber-900", bar: "bg-amber-500" },
};

const COLUMNS: Actor[] = ["auto", "ai", "human"];

const HowItWorks = () => {
  const { t } = useLang();
  const h = t.how;
  const Next = t.dir === "rtl" ? ArrowLeft : ArrowRight;
  const cell = (value: string) => (value === "does" ? h.does : value === "explains" ? h.explains : value);

  return (
    <Section id="how" tone="tint" eyebrow={h.eyebrow} title={h.title} text={h.text}>
      <div className="grid gap-4 md:grid-cols-3">
        {h.layers.map((layer, i) => {
          const actor = ACTORS[layer.actor];
          return (
            <Reveal key={layer.name} delay={i * 0.08} className="surface overflow-hidden">
              <div className={`h-1.5 ${actor.bar}`} />
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${actor.chip}`}>
                    <actor.Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground" dir="auto">
                    {layer.tool}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">{layer.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{layer.text}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {layer.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${actor.bar}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="surface mt-4 p-6">
        <p className="text-sm font-semibold">{h.flowTitle}</p>
        <ol className="mt-4 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {h.flow.map((step, i) => (
            <li key={step} className="contents">
              <span
                className={`flex-1 rounded-xl border px-3 py-3 text-center text-sm ${
                  i === 3 ? "border-amber-400 bg-amber-50 font-semibold text-amber-900" : "border-border bg-background"
                }`}
              >
                {step}
              </span>
              {i < h.flow.length - 1 && (
                <>
                  <Next className="hidden h-4 w-4 shrink-0 text-muted-foreground lg:block" aria-hidden />
                  <ArrowDown className="mx-auto h-4 w-4 shrink-0 text-muted-foreground lg:hidden" aria-hidden />
                </>
              )}
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="ink rounded-2xl p-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Plug className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-display text-xl font-bold">{h.mcpTitle}</h3>
          <p className="mt-3 leading-relaxed text-white/80">{h.mcpText}</p>
          <p className="mt-4 text-xs leading-relaxed text-white/50">{h.mcpNote}</p>
        </Reveal>

        <Reveal className="surface p-4 sm:p-6">
          <h3 className="font-display text-lg font-bold">{h.tableTitle}</h3>
          <table className="mt-3 w-full table-fixed text-start text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border">
                {h.tableHead.map((head, i) => (
                  <th key={head} className={`py-2 text-start font-semibold ${i === 0 ? "w-[34%]" : ""}`}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {h.tasks.map((task) => (
                <tr key={task.name} className="border-b border-border/60 last:border-0">
                  <th scope="row" className="py-2.5 pe-2 text-start font-medium">{task.name}</th>
                  {COLUMNS.map((actor, i) => (
                    <td key={actor} className="py-2.5 pe-1 align-middle">
                      {task.who[i] ? (
                        <span className={`inline-block rounded-md px-1.5 py-0.5 leading-snug sm:px-2 ${ACTORS[actor].chip}`}>
                          {cell(task.who[i])}
                        </span>
                      ) : (
                        <span className="text-muted-foreground/50">·</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </Section>
  );
};

export default HowItWorks;
