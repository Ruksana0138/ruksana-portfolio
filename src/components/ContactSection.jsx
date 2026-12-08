import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function ContactSection({ onCopyEmail, copied, onOpenResume }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus("Please complete all fields before sending.");
      return;
    }

    const body = `Hi Ruksana,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()} (${form.email.trim()})`;
    const mailtoUrl = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setStatus("Opening your email client with your message ready...");
    window.location.href = mailtoUrl;
  }

  return (
    <section id="contact" className="py-16">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            05 / Contact
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-100">
            Let&apos;s build something together
          </h2>
          <p className="max-w-2xl text-slate-600 dark:text-zinc-400">
            Open to React / Front-End Developer roles (remote, hybrid, or relocation). Reach out directly via email or
            the form below.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.2fr]">
        <Reveal delay={80}>
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70">
            <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-zinc-100">Direct Channels</h3>

            <div className="mb-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/5">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">EMAIL</div>
                  <div className="break-all text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {PROFILE.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-100"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/5">
                <div className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">LOCATION</div>
                <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{PROFILE.location}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
              >
                LinkedIn ↗
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-sheen rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-500/20"
              >
                View Resume
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 rounded-2xl border border-slate-200 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-name" className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  Your Name
                </label>
                <input
                  id="r-name"
                  type="text"
                  required
                  placeholder="Priya Nair"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-email" className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  Your Email
                </label>
                <input
                  id="r-email"
                  type="email"
                  required
                  placeholder="recruiter@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="r-subject" className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  Subject
                </label>
                <input
                  id="r-subject"
                  type="text"
                  required
                  placeholder="Front-End / React Developer Opportunity"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="r-message" className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  Message
                </label>
                <textarea
                  id="r-message"
                  rows={4}
                  required
                  placeholder="Share role details, interview availability, or project notes..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="btn-sheen w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/25"
                >
                  Send via Email App
                </button>
              </div>
            </div>

            {status && (
              <p role="status" className="mt-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
