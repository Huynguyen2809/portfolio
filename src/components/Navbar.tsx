"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Menu, Moon, Search, Sun, X } from "lucide-react";
import { copy, Locale, profile } from "@/data/portfolio";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

const SECTION_IDS = ["overview", "experience", "projects", "skills", "contact"] as const;

export function Navbar({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
  onOpenCommand,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const t = copy[locale].nav;

  const links = [
    { id: "overview", href: "#overview", label: t.overview },
    { id: "experience", href: "#experience", label: t.experience },
    { id: "projects", href: "#projects", label: t.projects },
    { id: "skills", href: "#skills", label: t.skills },
    { id: "contact", href: "#contact", label: t.contact },
  ];

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--text)] font-mono text-xs font-semibold text-[var(--bg)] transition-transform group-hover:scale-105">
            H
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-[var(--text)]">
            {profile.brand}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => {
            const isActive = activeSection === l.id;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={t.searchPlaceholder}
            className="flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] shadow-xs transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.searchPlaceholder}</span>
            <kbd className="hidden items-center gap-0.5 rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline-flex">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            title={locale === "en" ? "Switch to Tiếng Việt" : "Chuyển sang English"}
            className="min-h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text)] shadow-xs transition-colors hover:border-[var(--border-hover)]"
          >
            <span className={locale === "en" ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}>
              EN
            </span>
            <span className="mx-1 text-[var(--border-hover)]">/</span>
            <span className={locale === "vi" ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}>
              VI
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-xs transition-colors hover:border-[var(--border-hover)]"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3 md:hidden"
        >
          <ul className="space-y-1">
            {links.map((l) => {
              const isActive = activeSection === l.id;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
