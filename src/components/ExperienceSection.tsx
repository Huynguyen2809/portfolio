"use client";

import { Building2, GraduationCap } from "lucide-react";
import { copy, Locale, profile } from "@/data/portfolio";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const t = copy[locale].experience;
  const intern = profile.internship;
  const edu = profile.education;

  return (
    <section id="experience" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
            {t.heading}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Internship Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-colors hover:border-[var(--border-hover)] md:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text)]">
                    {intern.role[locale]}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-muted)]">
                    {intern.company} · {intern.location[locale]}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--text)]">
                {intern.period}
              </span>
            </div>

            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {intern.bullets[locale].map((bullet, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
              {intern.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-colors hover:border-[var(--border-hover)] md:p-8 lg:col-span-4">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {t.eduHeading}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald)]">
                  <GraduationCap className="h-4 w-4" />
                </span>
              </div>

              <span className="inline-block rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--emerald)]">
                {edu.period[locale]}
              </span>

              <h3 className="mt-4 text-xl font-bold text-[var(--text)]">
                {edu.school}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                {edu.location[locale]}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {edu.degree[locale]}
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
                <span>{locale === "en" ? "Availability" : "Trạng thái"}</span>
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[var(--text)]">
                {locale === "en"
                  ? "Available for Full-time Fresher roles"
                  : "Sẵn sàng nhận việc Full-time Fresher"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
