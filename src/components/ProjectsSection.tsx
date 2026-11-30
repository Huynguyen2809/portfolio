"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, FolderGit2, X } from "lucide-react";
import { copy, Locale, ProjectCategory, ProjectItem, projects } from "@/data/portfolio";

interface ProjectsSectionProps {
  locale: Locale;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const CATEGORIES: ProjectCategory[] = ["all", "fullstack", "automation", "ai"];

export function ProjectsSection({
  locale,
  selectedProject,
  onSelectProject,
}: ProjectsSectionProps) {
  const t = copy[locale].projects;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openModal = (project: ProjectItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    onSelectProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
              {t.heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:shrink-0">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)] shadow-xs"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text)]"
                  }`}
                >
                  {t.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => openModal(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openModal(project);
                }
              }}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>{project.highlightBadge}</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    #{project.index} · {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>

                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {project.role[locale]}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text)]">
                  <span>{t.readMore}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => onSelectProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="subtle-scroll max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl md:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                  {selectedProject.highlightBadge}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  #{selectedProject.index} · {selectedProject.year}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label={t.modal.close}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[var(--text)]">
              {selectedProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
              {selectedProject.role[locale]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {selectedProject.summary[locale]}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.modal.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {selectedProject.problem[locale]}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--emerald)]">
                  {t.modal.solution}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {selectedProject.solution[locale]}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.modal.highlights}
              </p>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {selectedProject.bullets[locale].map((b, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <span>{t.modal.repo}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
