"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2 } from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroTerminal } from "@/components/HeroTerminal";
import { Navbar } from "@/components/Navbar";
import { OverviewBento } from "@/components/OverviewBento";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { Locale, ProjectItem } from "@/data/portfolio";

const PREFS_EVENT = "portfolio-prefs-change";

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = localStorage.getItem("portfolio-locale");
    if (saved === "en" || saved === "vi") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

function getThemeSnapshot(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

export default function Home() {
  const locale = useSyncExternalStore<Locale>(subscribePrefs, getLocaleSnapshot, () => "en");
  const theme = useSyncExternalStore<"light" | "dark">(subscribePrefs, getThemeSnapshot, () => "light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const toggleLocale = useCallback(() => {
    const next: Locale = getLocaleSnapshot() === "en" ? "vi" : "en";
    try {
      localStorage.setItem("portfolio-locale", next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const next = getThemeSnapshot() === "light" ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar
        locale={locale}
        onToggleLocale={toggleLocale}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroTerminal
          locale={locale}
          onOpenCommand={() => setCommandOpen(true)}
          onNotify={showToast}
        />
        <OverviewBento locale={locale} />
        <ExperienceSection locale={locale} />
        <ProjectsSection
          locale={locale}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <SkillsSection locale={locale} />
      </main>

      <ContactFooter locale={locale} onNotify={showToast} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        locale={locale}
        onToggleLocale={toggleLocale}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
        onNotify={showToast}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-2.5 text-xs font-medium text-[var(--text)] shadow-lg backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--emerald)]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
