import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const previousFocus = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="animate-modal-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-900">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/95">
          <h3 id="case-modal-title" className="text-lg font-bold text-slate-900 dark:text-zinc-100">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:text-zinc-300"
          >
            Close <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="max-h-72 w-full rounded-xl border border-slate-200 object-cover dark:border-white/10"
          />

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div>
            <h4 className="mb-1 font-mono text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
              Problem &amp; Goal
            </h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{project.caseStudy.problem}</p>
          </div>

          <div>
            <h4 className="mb-1 font-mono text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
              Architecture
            </h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {project.caseStudy.architecture}
            </p>
          </div>

          <div>
            <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
              Key Engineering Highlights
            </h4>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-zinc-400">
              {project.caseStudy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:shadow-md hover:shadow-emerald-500/20"
              >
                Open Live Demo <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 dark:border-white/10 dark:text-zinc-100"
            >
              Inspect GitHub Repository <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
