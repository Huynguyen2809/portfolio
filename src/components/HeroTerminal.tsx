"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Check, Command, Copy, ExternalLink, Terminal } from "lucide-react";
import { copy, Locale, profile, projects, skillGroups } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface HeroTerminalProps {
  locale: Locale;
  onOpenCommand: () => void;
  onNotify?: (msg: string) => void;
}

interface LogEntry {
  cmd: string;
  lines: string[];
}

const COMMANDS = ["whoami", "intern", "projects", "skills", "contact", "help"] as const;

function buildCommandOutput(cmd: string, locale: Locale): string[] | null {
  switch (cmd) {
    case "whoami":
      return [
        `name:     "${profile.name}"`,
        `role:     "Software Engineer Fresher"`,
        `school:   "${profile.education.school}"`,
        `location: "${profile.location[locale]}"`,
        `focus:    [${copy[locale].bento.focusItems.map((f) => `"${f}"`).join(", ")}]`,
      ];
    case "intern":
      return [
        `company:  "${profile.internship.company}" (${profile.internship.period})`,
        `role:     "${profile.internship.role[locale]}"`,
        ...profile.internship.bullets[locale].map((b) => `-> ${b}`),
      ];
    case "projects":
      return projects.map(
        (p) => `[${p.index}] ${p.title} (${p.year}) — ${p.stack.join(", ")}`
      );
    case "skills":
      return skillGroups.map(
        (g) => `${g.id.padEnd(10, " ")} ${g.items.join(", ")}`
      );
    case "contact":
      return [
        `email:  ${profile.email}`,
        `phone:  ${profile.phone}`,
        `github: ${profile.githubHandle}`,
      ];
    case "help":
      return [
        locale === "en"
          ? "Available commands: whoami | intern | projects | skills | contact | clear"
          : "Các lệnh hỗ trợ: whoami | intern | projects | skills | contact | clear",
      ];
    default:
      return null;
  }
}

export function HeroTerminal({ locale, onOpenCommand, onNotify }: HeroTerminalProps) {
  const t = copy[locale].hero;
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<LogEntry[]>(() => [
    {
      cmd: "whoami",
      lines: buildCommandOutput("whoami", locale) ?? [],
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [logs]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(profile.email, `mailto:${profile.email}`);
    if (ok) {
      setCopied(true);
      onNotify?.(locale === "en" ? "Email copied to clipboard" : "Đã sao chép email");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [...prev, cmd]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    const lines =
      buildCommandOutput(cmd, locale) ?? [
        locale === "en"
          ? `zsh: command not found: ${cmd}. Try "help".`
          : `zsh: không tìm thấy lệnh: ${cmd}. Thử gõ "help".`,
      ];

    setLogs((prev) => [...prev.slice(-4), { cmd, lines }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= history.length - 1) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = [...COMMANDS, "clear"].find((c) => c.startsWith(q));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-dot-grid">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        {/* Left: Clean Modern Typography */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text)] shadow-xs backdrop-blur-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span>{t.status}</span>
          </div>

          <h1 className="text-4xl leading-[1.12] font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {t.titleStart}{" "}
            <span className="bg-gradient-to-r from-[var(--accent)] to-indigo-400 bg-clip-text text-transparent">
              {t.titleAccent}
            </span>{" "}
            {t.titleEnd}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {t.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90"
            >
              <span>{t.viewProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--emerald)]" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>{t.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>
          </div>

          {/* Command Palette Hint */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{t.terminalHint}</span>
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open Command Palette"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
            >
              <Command className="h-3 w-3" />K
            </button>
          </div>
        </div>

        {/* Right: Interactive Backend/Automation Terminal */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#27272a] bg-[#0c0c0f] text-zinc-100 shadow-2xl ring-1 ring-white/5">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141418] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Terminal className="h-3 w-3" />
                <span>huy-nguyen — zsh</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                ONLINE
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-zinc-800/80 bg-[#101014] px-4 py-2">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-indigo-500/60 hover:bg-indigo-500/10 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              ref={scrollRef}
              className="terminal-scroll h-64 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {logs.map((entry, idx) => (
                <div key={idx} className="mb-3 last:mb-0">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <span className="text-emerald-400">➜</span>
                    <span className="text-indigo-400">~</span>
                    <span className="font-semibold text-white">{entry.cmd}</span>
                  </div>
                  <div className="mt-1 space-y-0.5 pl-4 text-zinc-300">
                    {entry.lines.map((line, lIdx) => (
                      <div key={lIdx} className="break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-800 bg-[#101014] px-4 py-2.5 font-mono text-xs"
            >
              <span className="text-emerald-400">➜</span>
              <span className="text-indigo-400">~</span>
              <input
                id="terminal-command-input"
                name="terminalCommand"
                aria-label={
                  locale === "en"
                    ? "Interactive terminal command input"
                    : "Ô nhập lệnh terminal"
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  locale === "en"
                    ? "Type a command (Tab to autocomplete, ↑↓ history)..."
                    : "Nhập lệnh (Tab tự điền, ↑↓ lịch sử)..."
                }
                className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
