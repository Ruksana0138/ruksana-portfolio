import { useState } from "react";
import { Check, CheckCircle2, Code2, Copy, ExternalLink, FileText, Terminal, User } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const PANEL_TABS = [
  { id: "overview", label: "Profile", icon: User },
  { id: "code", label: "Architecture", icon: Code2 },
  { id: "tests", label: "Quality", icon: Terminal }
];

export default function Hero({ onOpenResume, onCopyEmail, copied }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section id="home" className="py-14 md:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.95fr]">
        <div>
          <div
            style={{ "--delay": "0ms" }}
            className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            Available for Front-End / React Roles
          </div>

          <h1
            style={{ "--delay": "70ms" }}
            className="animate-fade-up mb-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-zinc-50"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
            .
          </h1>

          <p
            style={{ "--delay": "140ms" }}
            className="animate-fade-up mb-3 text-lg font-semibold text-slate-800 sm:text-xl dark:text-zinc-200"
          >
            React Developer building fast, accessible, component-driven web apps.
          </p>

          <p
            style={{ "--delay": "210ms" }}
            className="animate-fade-up mb-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400"
          >
            Front-end engineer with 3+ years of enterprise experience at Infosys Ltd—specializing in ReactJS, Redux,
            TanStack React Query, REST &amp; JWT integrations, and tested UI architecture with Jest &amp; React Testing
            Library.
          </p>

          <div style={{ "--delay": "280ms" }} className="animate-fade-up mb-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:shadow-emerald-500/35"
            >
              View Featured Work
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
            >
              <FileText className="h-4 w-4" />
              Resume / CV
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
            >
              Get in Touch
            </a>
          </div>

          <div
            style={{ "--delay": "340ms" }}
            className="animate-fade-up flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-zinc-400"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              LinkedIn <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span className={copied ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}>
                {copied ? "Copied email!" : PROFILE.email}
              </span>
            </button>
          </div>
        </div>

        <aside
          aria-label="Developer profile summary"
          style={{ "--delay": "180ms" }}
          className="animate-fade-up relative overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xl transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/80"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-400" />

          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/10">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex gap-1" role="tablist" aria-label="Developer snapshot tabs">
              {PANEL_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === "overview" && (
            <div key="overview" className="animate-filter-card">
              <div className="mb-5 flex items-center gap-4">
                <div className="animate-float-slow grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 to-cyan-400/15">
                  <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <circle
                      cx="32"
                      cy="24"
                      r="11"
                      fill="#10b981"
                      fillOpacity="0.22"
                      stroke="#10b981"
                      strokeWidth="2"
                    />
                    <path
                      d="M16 52c0-8.837 7.163-16 16-16s16 7.163 16 16"
                      stroke="#06b6d4"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="#06b6d4"
                      fillOpacity="0.12"
                    />
                    <path d="M23 20c2-5 16-6 18 1" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                    <rect
                      x="20"
                      y="42"
                      width="24"
                      height="14"
                      rx="3"
                      fill="#09090b"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M27 49l-2.5-2 2.5-2M37 45l2.5 2-2.5 2M33.5 44.5l-3 5"
                      stroke="#22d3ee"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-100">{PROFILE.name}</h2>
                  <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Senior Systems Engineer (Ex-Infosys)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">Palakkad, Kerala · Remote / Hybrid</p>
                </div>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2.5">
                {[
                  { val: "3+ Yrs", lbl: "Enterprise React Exp." },
                  { val: "3x", lbl: "Infosys Certified" },
                  { val: "MCA", lbl: "KTU · Computer Apps" },
                  { val: "Jest", lbl: "Unit & RTL Testing" }
                ].map((item) => (
                  <div
                    key={item.lbl}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="font-mono text-lg font-extrabold text-slate-900 dark:text-zinc-100">
                      {item.val}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-zinc-400">{item.lbl}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["ReactJS", "Redux", "React Query", "Tailwind", "Vite"].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === "code" && (
            <div key="code" className="animate-filter-card space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 dark:border-white/10">
                <p className="text-zinc-500">// Production React engineering focus</p>
                <p className="mt-1">
                  <span className="text-emerald-400">const</span>{" "}
                  <span className="text-cyan-300">frontendStack</span> = {"{"}
                </p>
                <p className="pl-4">
                  ui: [<span className="text-amber-300">&quot;React 19&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Tailwind CSS&quot;</span>],
                </p>
                <p className="pl-4">
                  state: [<span className="text-amber-300">&quot;Redux&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;React Query&quot;</span>],
                </p>
                <p className="pl-4">
                  auth: <span className="text-amber-300">&quot;REST + JWT&quot;</span>,
                </p>
                <p className="pl-4">
                  perf: [<span className="text-amber-300">&quot;React.lazy&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;memoization&quot;</span>]
                </p>
                <p>{"};"}</p>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                Clean separation of server cache, UI state, and route-level code splitting for responsive SPAs.
              </p>
            </div>
          )}

          {activeTab === "tests" && (
            <div key="tests" className="animate-filter-card space-y-2.5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/5">
                <div className="mb-2 flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-slate-800 dark:text-zinc-200">Jest + React Testing Library</span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-400">
                    Verified
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
                  {[
                    "Component behavior & accessible role assertions",
                    "Category filtering, modals & keyboard Escape handling",
                    "Form validation & responsive navigation states"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                Built &amp; tested with Vite + Vitest + React Testing Library
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
