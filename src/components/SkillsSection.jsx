import { SKILL_GROUPS } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function SkillsSection({ selectedSkill, onSelectSkill }) {
  return (
    <section id="skills" className="py-16">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            02 / Technical Stack
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100">
            Core skills &amp; tooling
          </h2>
          <p className="max-w-2xl text-slate-600 dark:text-zinc-400">
            Grouped by layer across UI frameworks, state management, styling, and automated testing. Click any skill to
            highlight matching work below.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <Reveal key={group.title} delay={idx * 70}>
            <article className="h-full rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/45 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/70">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">{group.title}</h3>
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {group.tag}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const active = selectedSkill === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onSelectSkill?.(active ? null : item)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 ${
                        active
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
