"use client";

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
      <div className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {t.eyebrow}
        </h2>

        <div className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {/* Internship Row */}
          <div className="grid gap-4 py-8 md:grid-cols-12">
            <div className="font-mono text-xs text-[var(--text-muted)] md:col-span-3">
              <div>{intern.period}</div>
              <div className="mt-1">{intern.location[locale]}</div>
            </div>

            <div className="md:col-span-9">
              <h3 className="text-base font-semibold text-[var(--text)]">
                {intern.role[locale]} ·{" "}
                <span className="font-normal text-[var(--text-muted)]">
                  {intern.company}
                </span>
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {intern.bullets[locale].map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="text-[var(--accent)]">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {intern.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Row */}
          <div className="grid gap-4 py-8 md:grid-cols-12">
            <div className="font-mono text-xs text-[var(--text-muted)] md:col-span-3">
              <div>{edu.period[locale]}</div>
              <div className="mt-1">{edu.location[locale]}</div>
            </div>

            <div className="md:col-span-9">
              <h3 className="text-base font-semibold text-[var(--text)]">
                {edu.school}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {edu.degree[locale]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
