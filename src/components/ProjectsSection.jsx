import { useState } from "react";
import { Armchair, ExternalLink, Globe, X } from "lucide-react";
import { MORE_PROJECTS, PROJECTS } from "../data/portfolioData";
import Reveal from "./Reveal";

const FILTERS = ["All", "React & State", "APIs & Data"];

const SKILL_ALIASES = {
  "React.js": ["React.js"],
  "React Hooks": ["React.js"],
  "TanStack React Query": ["React Query"],
  "Redux / RTK": ["Redux"],
  "RESTful APIs": ["Open-Meteo API", "Socket.io"],
  "JavaScript (ES6+)": ["JavaScript", "React.js"]
};

const MORE_PROJECT_ICONS = {
  armchair: Armchair,
  globe: Globe
};

function projectMatchesSkill(project, skill) {
  if (!skill) return false;
  const targets = SKILL_ALIASES[skill] || [skill];
  return project.stack.some((tech) =>
    targets.some((target) => tech.toLowerCase().includes(target.toLowerCase()))
  );
}

export default function ProjectsSection({ onSelectProject, selectedSkill, onClearSkill }) {
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-16">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              03 / Selected Work
            </p>
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100">
              Featured projects &amp; case studies
            </h2>
            <p className="max-w-2xl text-slate-600 dark:text-zinc-400">
              Click any project card to read its architecture breakdown, engineering decisions, and live/source links.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? "bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/25"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {selectedSkill && (
        <div className="animate-filter-card mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs">
          <span className="font-medium text-emerald-800 dark:text-emerald-300">
            Highlighting projects using <strong>{selectedSkill}</strong>
          </span>
          <button
            type="button"
            onClick={onClearSkill}
            className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-white/80 px-2.5 py-1 font-semibold text-emerald-800 transition hover:bg-white dark:bg-zinc-900/80 dark:text-emerald-300"
          >
            Clear <X className="h-3 w-3" />
          </button>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => {
          const isSkillMatch = projectMatchesSkill(project, selectedSkill);
          const isDimmed = Boolean(selectedSkill) && !isSkillMatch;

          return (
            <article
              key={`${filter}-${project.id}`}
              style={{ "--delay": `${idx * 65}ms` }}
              className={`animate-filter-card flex flex-col overflow-hidden rounded-2xl border bg-white/85 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl dark:bg-zinc-900/75 ${
                isSkillMatch
                  ? "border-emerald-500 ring-2 ring-emerald-500/25"
                  : "border-slate-200 dark:border-white/10"
              } ${isDimmed ? "opacity-55" : "opacity-100"}`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open ${project.title} case study`}
                className="group relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-white/10"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-2.5 right-2.5 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] text-zinc-100 transition duration-200 group-hover:border-emerald-400/50 group-hover:text-emerald-300">
                  Case Study ↗
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="mb-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {project.type}
                </p>
                <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-zinc-100">{project.title}</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {project.shortDesc}
                </p>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                  >
                    Case Study
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sheen inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:shadow-md hover:shadow-emerald-500/20"
                    >
                      Live Demo <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-xs font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {MORE_PROJECTS.map((item, idx) => {
          const Icon = MORE_PROJECT_ICONS[item.icon] || Armchair;
          return (
            <Reveal key={item.title} delay={idx * 80}>
              <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:-translate-y-0.5 hover:border-emerald-500/45 hover:shadow-lg sm:flex-row sm:items-center dark:border-white/10 dark:bg-zinc-900/70">
                <div className="flex items-start gap-3.5">
                  <div
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-cyan-400/15 text-emerald-600 dark:text-emerald-400"
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-zinc-100">{item.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-zinc-400">{item.desc}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:shadow-md hover:shadow-emerald-500/20"
                  >
                    Live Demo <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={item.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                  >
                    Code
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
