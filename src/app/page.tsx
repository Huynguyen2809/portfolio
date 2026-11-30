"use client";

import { useEffect, useState } from "react";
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

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar
        locale={locale}
        onToggleLocale={() => setLocale((prev) => (prev === "en" ? "vi" : "en"))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroTerminal
          locale={locale}
          onOpenCommand={() => setCommandOpen(true)}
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

      <ContactFooter locale={locale} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        locale={locale}
        onToggleLocale={() => setLocale((prev) => (prev === "en" ? "vi" : "en"))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
        onSelectProject={(project) => setSelectedProject(project)}
        onNotify={showToast}
      />

      {toastMsg && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[var(--emerald)]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
