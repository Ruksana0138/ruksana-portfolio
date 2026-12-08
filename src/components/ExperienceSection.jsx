import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            04 / Experience &amp; Credentials
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100">
            Work history, certifications &amp; education
          </h2>
        </div>
      </Reveal>

      <div className="grid items-start gap-6 lg:grid-cols-[1.45fr_0.9fr]">
        <div className="relative space-y-5 pl-7 before:absolute before:bottom-2 before:left-2 before:top-2 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:to-cyan-400">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 90}>
              <article className="relative rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/45 hover:shadow-lg before:absolute before:-left-[25px] before:top-6 before:h-3.5 before:w-3.5 before:rounded-full before:border-[3px] before:border-slate-50 before:bg-emerald-500 before:ring-1 before:ring-emerald-500 dark:border-white/10 dark:bg-zinc-900/70 dark:before:border-zinc-950">
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">{item.role}</h3>
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {item.period}
                  </span>
                </div>
                <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-zinc-300">{item.company}</p>
                <ul className="list-disc space-y-1.5 pl-4 text-sm text-slate-600 dark:text-zinc-400">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="space-y-5">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Certifications
              </p>
              <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-zinc-100">Verified Credentials</h3>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title}>
                    <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{cert.title}</div>
                    <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">{cert.meta}</div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Education
              </p>
              <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-zinc-100">Academic Background</h3>
              <ul className="space-y-3">
                {EDUCATION.map((edu) => (
                  <li key={edu.title}>
                    <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{edu.title}</div>
                    <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">{edu.meta}</div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Languages
              </p>
              <p className="text-sm text-slate-700 dark:text-zinc-300">{PROFILE.languages}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
