"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Globe,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { copy, Locale, profile, ProjectItem, projects } from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: "navigation" | "projects" | "actions";
  label: string;
  hint?: string;
  icon: "nav" | "project" | "copy" | "theme" | "lang" | "link";
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  onToggleLocale: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onNotify: (msg: string) => void;
}

export function CommandPalette(props: CommandPaletteProps) {
  if (!props.open) return null;
  return <CommandPaletteDialog {...props} />;
}

function CommandPaletteDialog({
  onClose,
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
  onSelectProject,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = copy[locale].cmd;

  const items: CommandItem[] = useMemo(() => {
    const navLabels = copy[locale].nav;
    const go = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };

    const navItems: CommandItem[] = [
      { id: "nav-overview", group: "navigation", label: navLabels.overview, hint: "#overview", icon: "nav", action: () => go("#overview") },
      { id: "nav-experience", group: "navigation", label: navLabels.experience, hint: "#experience", icon: "nav", action: () => go("#experience") },
      { id: "nav-projects", group: "navigation", label: navLabels.projects, hint: "#projects", icon: "nav", action: () => go("#projects") },
      { id: "nav-skills", group: "navigation", label: navLabels.skills, hint: "#skills", icon: "nav", action: () => go("#skills") },
      { id: "nav-contact", group: "navigation", label: navLabels.contact, hint: "#contact", icon: "nav", action: () => go("#contact") },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "projects",
      label: p.title,
      hint: p.highlightBadge,
      icon: "project",
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "actions",
        label: locale === "en" ? `Copy Email (${profile.email})` : `Sao chép Email (${profile.email})`,
        icon: "copy",
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onNotify(locale === "en" ? "Email copied to clipboard" : "Đã sao chép email");
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
          onClose();
        },
      },
      {
        id: "act-copy-phone",
        group: "actions",
        label: locale === "en" ? `Copy Phone (${profile.phone})` : `Sao chép SĐT (${profile.phone})`,
        icon: "copy",
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.phone);
            onNotify(locale === "en" ? "Phone copied to clipboard" : "Đã sao chép số điện thoại");
          } catch {
            window.location.href = `tel:${profile.phone.replace(/\s+/g, "")}`;
          }
          onClose();
        },
      },
      {
        id: "act-lang",
        group: "actions",
        label: locale === "en" ? "Switch Language to Tiếng Việt" : "Chuyển ngôn ngữ sang English",
        icon: "lang",
        action: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "actions",
        label:
          theme === "light"
            ? locale === "en"
              ? "Switch to Dark Mode"
              : "Chuyển sang giao diện Tối"
            : locale === "en"
            ? "Switch to Light Mode"
            : "Chuyển sang giao diện Sáng",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: `Open GitHub (${profile.githubHandle})`,
        icon: "link",
        action: () => {
          window.open(profile.github, "_blank", "noreferrer");
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [locale, theme, onClose, onSelectProject, onNotify, onToggleLocale, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeActiveIdx = filtered.length ? Math.min(activeIdx, filtered.length - 1) : 0;

  useEffect(() => {
    itemRefs.current[safeActiveIdx]?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIdx]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeActiveIdx]) {
        e.preventDefault();
        filtered[safeActiveIdx].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, safeActiveIdx, onClose]);

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "project":
        return <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />;
      case "copy":
        return <Copy className="h-4 w-4 text-[var(--emerald)]" />;
      case "lang":
        return <Globe className="h-4 w-4 text-[var(--text-muted)]" />;
      case "theme":
        return theme === "light" ? (
          <Moon className="h-4 w-4 text-[var(--text-muted)]" />
        ) : (
          <Sun className="h-4 w-4 text-[var(--text-muted)]" />
        );
      case "link":
        return <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />;
      default:
        return <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />;
    }
  };

  const groups: CommandItem["group"][] = ["navigation", "projects", "actions"];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            id="command-palette-input"
            name="commandSearch"
            aria-label={t.placeholder}
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            ESC
          </kbd>
        </div>

        <div className="subtle-scroll max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              {t.empty}
            </div>
          ) : (
            groups.map((grp) => {
              const grpItems = filtered.filter((i) => i.group === grp);
              if (grpItems.length === 0) return null;
              return (
                <div key={grp} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {t.groups[grp]}
                  </div>
                  {grpItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isActive = globalIdx === safeActiveIdx;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[globalIdx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIdx(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-[var(--accent-soft)] text-[var(--text)]"
                            : "text-[var(--text-muted)] hover:bg-[var(--surface-subtle)]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {renderIcon(item.icon)}
                          <span className="font-medium text-[var(--text)]">
                            {item.label}
                          </span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span className="flex items-center gap-1.5">
            <Terminal className="h-3 w-3" />
            <span>huy.dev command menu</span>
          </span>
          <span>↑↓ navigate · ↵ select</span>
        </div>
      </div>
    </div>
  );
}
