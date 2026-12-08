import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";

const CaseStudyModal = lazy(() => import("./components/CaseStudyModal"));
const ResumeModal = lazy(() => import("./components/ResumeModal"));

function getInitialTheme() {
  try {
    const saved = window.localStorage?.getItem?.("rb-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      window.localStorage?.setItem?.("rb-theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = ["about", "skills", "projects", "experience", "contact"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onScroll() {
      setShowScrollTop(window.scrollY > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  }

  function handleSelectSkill(skill) {
    setSelectedSkill(skill);
    if (skill) {
      document.getElementById("projects")?.scrollIntoView?.({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
      <div className="bg-architect-grid pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onOpenResume={() => setResumeOpen(true)}
        activeSection={activeSection}
      />

      <main id="main-content" className="mx-auto max-w-6xl px-6">
        <Hero onOpenResume={() => setResumeOpen(true)} onCopyEmail={handleCopyEmail} copied={copied} />
        <AboutSection />
        <SkillsSection selectedSkill={selectedSkill} onSelectSkill={handleSelectSkill} />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <ExperienceSection />
        <ContactSection onCopyEmail={handleCopyEmail} copied={copied} onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="mt-10 border-t border-slate-200 py-7 text-sm text-slate-600 dark:border-white/10 dark:text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
          <p>© 2026 {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.</p>
          <div className="flex gap-5">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500">
              LinkedIn
            </a>
            <a href="#home" className="hover:text-emerald-500">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <a
          href="#home"
          aria-label="Back to top"
          className="animate-fade-up no-print fixed bottom-6 right-6 z-30 grid h-10 w-10 place-items-center rounded-full border border-emerald-500/40 bg-white/90 text-emerald-700 shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-slate-950 dark:bg-zinc-900/90 dark:text-emerald-400"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      )}

      <Suspense fallback={null}>
        {selectedProject && <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        {resumeOpen && <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />}
      </Suspense>
    </div>
  );
}
