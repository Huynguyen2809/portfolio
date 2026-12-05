"use client";

import { copy, Locale, skillGroups } from "@/data/portfolio";

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const t = copy[locale].skills;

  return (
    <section id="skills" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {t.eyebrow}
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="text-sm font-semibold text-[var(--text)]">
                {group.title[locale]}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                {group.subtitle[locale]}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
