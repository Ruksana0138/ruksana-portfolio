import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar({ theme, onToggleTheme, onOpenResume, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/85 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <div
        aria-hidden="true"
        className="h-0.5 bg-gradient-to-r from-emerald-500 to-cyan-400 transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav aria-label="Primary navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 font-extrabold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-400 font-mono text-xs font-bold text-slate-950 transition duration-200 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-emerald-500/25">
            RB
          </span>
          <span>Ruksana B</span>
        </a>

        <div className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden rounded-lg border border-slate-300 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 md:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-300 bg-white/80 text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-300 bg-white/80 text-slate-800 transition hover:border-emerald-500/60 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="animate-drawer flex flex-col gap-1 border-t border-slate-200 bg-white px-6 py-4 md:hidden dark:border-white/10 dark:bg-zinc-900"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenResume();
            }}
            className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-emerald-700 transition hover:bg-slate-100 dark:text-emerald-400 dark:hover:bg-white/5"
          >
            View / Print Resume
          </button>
        </div>
      )}
    </header>
  );
}
