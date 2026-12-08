import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from "../data/portfolioData";

const RESUME_SKILLS = [
  { label: "Frameworks & Libraries", value: "ReactJS, React Router, React Hooks, React Query" },
  { label: "Languages", value: "JavaScript (ES6+), HTML5, CSS3" },
  { label: "State Management", value: "Redux, Context API" },
  { label: "Styling", value: "Tailwind CSS, Responsive Design" },
  { label: "Testing", value: "Jest, React Testing Library" },
  { label: "Backend & APIs", value: "Node.js, RESTful APIs, JWT authentication" },
  { label: "Tools & Version Control", value: "Git, GitHub" }
];

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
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
  }, [open, onClose]);

  if (!open) return null;

  const phoneHref = `tel:${PROFILE.phone.replace(/\s+/g, "")}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="resume-print-root animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="animate-modal-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-900">
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/95">
          <div>
            <h3 id="resume-modal-title" className="text-lg font-bold text-slate-900 dark:text-zinc-100">
              Resume — {PROFILE.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              ATS-friendly layout · Choose &ldquo;Save as PDF&rdquo; in print dialog
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-sheen inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:shadow-md hover:shadow-emerald-500/25"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:text-zinc-300"
            >
              Close <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="resume-sheet rounded-xl bg-white p-6 text-[13px] leading-relaxed text-slate-900 sm:p-7">
            <header className="border-l-4 border-teal-700 pl-3.5">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{PROFILE.name}</h2>
                <span className="text-slate-400">|</span>
                <span className="text-base font-bold text-teal-700">{PROFILE.role.replace("Front-End / ", "")}</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-700">
                Palakkad, Kerala ·{" "}
                <a href={phoneHref} className="font-semibold text-teal-800 hover:underline">
                  {PROFILE.phone}
                </a>{" "}
                ·{" "}
                <a href={`mailto:${PROFILE.email}`} className="text-teal-700 hover:underline">
                  {PROFILE.email}
                </a>
              </p>
              <p className="mt-0.5 text-xs text-slate-700">
                <strong>Portfolio:</strong>{" "}
                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:underline"
                >
                  ruksana-portfolio.vercel.app
                </a>{" "}
                · <strong>GitHub:</strong>{" "}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:underline"
                >
                  github.com/Ruksana0138
                </a>{" "}
                · <strong>LinkedIn:</strong>{" "}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:underline"
                >
                  linkedin.com/in/ruksana-basheer-39086a268
                </a>
              </p>
            </header>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Summary
            </h3>
            <p className="mt-1.5 text-slate-800">
              React developer with 3+ years at Infosys building responsive, component-based web applications in ReactJS.
              Experienced across the front-end stack: reusable UI components, client-side routing, Redux and React Query
              state management, REST API and JWT integration, and unit/integration testing with Jest and React Testing
              Library. Works in agile teams with code review and applies performance techniques such as code splitting,
              lazy loading, and memoization.
            </p>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Technical Skills
            </h3>
            <dl className="mt-1.5 grid gap-y-1 sm:grid-cols-[190px_1fr]">
              {RESUME_SKILLS.map((skill) => (
                <div key={skill.label} className="contents">
                  <dt className="font-semibold text-slate-900">{skill.label}</dt>
                  <dd className="text-slate-700">{skill.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Professional Experience
            </h3>
            <div className="mt-1.5 space-y-3">
              {EXPERIENCE.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {item.role} — <span className="font-medium text-slate-700">{item.company}</span>
                    </p>
                    <span className="text-xs font-semibold text-slate-600">{item.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-slate-800">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Projects
            </h3>
            <ul className="mt-1.5 space-y-1.5 text-slate-800">
              <li>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong>Blog Application</strong>
                  <span className="text-xs font-semibold text-teal-700">
                    <a
                      href="https://blog-application-3pjv.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Live Demo
                    </a>{" "}
                    |{" "}
                    <a
                      href="https://github.com/Ruksana0138/Blog-Application"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                  </span>
                </div>
                <p>
                  Responsive multi-view blog platform in React.js and Tailwind CSS with full CRUD, TipTap rich-text
                  editing, React Router, and LocalStorage persistence.
                </p>
              </li>
              <li>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong>SkyCast — Weather Application</strong>
                  <span className="text-xs font-semibold text-teal-700">
                    <a
                      href="https://sky-cast-zeta-one.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Live Demo
                    </a>{" "}
                    |{" "}
                    <a
                      href="https://github.com/Ruksana0138/skyCast"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                  </span>
                </div>
                <p>
                  Weather dashboard in React.js powered by Open-Meteo REST APIs, TanStack React Query, debounced city
                  search, Recharts 24-hour curves, and 7-day forecasts.
                </p>
              </li>
              <li>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong>Real-Time Chat Application</strong>
                  <span className="text-xs font-semibold text-teal-700">
                    <a
                      href="https://chat-app-sandy-psi-16.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Live Demo
                    </a>{" "}
                    |{" "}
                    <a
                      href="https://github.com/Ruksana0138/CHAT-APP"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                  </span>
                </div>
                <p>
                  One-to-one real-time messaging interface built with React, Redux state management, and Socket.io.
                </p>
              </li>
            </ul>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Education
            </h3>
            <div className="mt-1.5 space-y-1 text-slate-800">
              {EDUCATION.map((edu) => (
                <div key={edu.title} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong>{edu.title}</strong> — {edu.meta.split(" · ")[0]}
                  </span>
                  <span className="text-xs text-slate-600">{edu.meta.split(" · ")[1]}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Certifications
            </h3>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-slate-800">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> — {cert.meta.replace(" · ", ", ")}
                </li>
              ))}
            </ul>

            <h3 className="mt-4 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              Languages
            </h3>
            <p className="mt-1.5 text-slate-800">{PROFILE.languages}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
