"use client";

import { Cloud, Code2, Database, LayoutTemplate, Wrench } from "lucide-react";
import { copy, Locale, skillGroups } from "@/data/portfolio";

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const t = copy[locale].skills;

  const getIcon = (id: string) => {
    switch (id) {
      case "backend":
        return <Code2 className="h-4 w-4 text-[var(--accent)]" />;
      case "frontend":
        return <LayoutTemplate className="h-4 w-4 text-[var(--emerald)]" />;
      case "databases":
        return <Database className="h-4 w-4 text-[var(--accent)]" />;
      default:
        return <Wrench className="h-4 w-4 text-[var(--emerald)]" />;
    }
  };

  return (
    <section id="skills" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
              {t.heading}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-muted)] shadow-xs">
            <Cloud className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>AWS IAM · Azure Fundamentals</span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[var(--text)]">
                    {group.title[locale]}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {group.subtitle[locale]}
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                  {getIcon(group.id)}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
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
