import Reveal from "./Reveal";

export default function AboutSection() {
  return (
    <section id="about" className="py-16">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            01 / Profile
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100">
            Engineering approach &amp; recent focus
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Reveal delay={80}>
          <div className="h-full space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-6 text-slate-600 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-400">
            <p>
              I&apos;m <strong className="text-slate-900 dark:text-zinc-100">Ruksana</strong>, a Front-End / React
              Developer based in Palakkad, Kerala, with{" "}
              <strong className="text-slate-900 dark:text-zinc-100">
                3+ years of production experience at Infosys Ltd
              </strong>{" "}
              (Sep 2021 – Feb 2025). I specialize in building modular, accessible user interfaces backed by clean state
              management and reliable API integrations.
            </p>
            <p>
              Since February 2025, I have focused on independent engineering upskilling—sharpening modern JavaScript
              (ES6+), React 19, Vite, Tailwind CSS, TanStack React Query, and component-driven architecture by shipping
              full-featured frontend applications.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="h-full rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70">
            <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-zinc-100">What I bring to a team</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">01</span>
                <span>
                  <strong className="text-slate-900 dark:text-zinc-100">Reusable UI Systems:</strong> Maintainable,
                  accessible component libraries with clean separation of state and presentation.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">02</span>
                <span>
                  <strong className="text-slate-900 dark:text-zinc-100">Predictable Data Flow:</strong> Redux, Context
                  API, React Query caching, and secure JWT auth flows.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">03</span>
                <span>
                  <strong className="text-slate-900 dark:text-zinc-100">Performance &amp; Quality:</strong> Code
                  splitting, lazy loading, memoization, and regression coverage via Jest &amp; RTL.
                </span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
