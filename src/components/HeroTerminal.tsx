"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Check, Command, Copy, ExternalLink, Terminal } from "lucide-react";
import { copy, Locale, profile, projects } from "@/data/portfolio";

interface HeroTerminalProps {
  locale: Locale;
  onOpenCommand: () => void;
}

interface LogEntry {
  cmd: string;
  lines: string[];
}

const COMMANDS = ["whoami", "intern", "projects", "skills", "contact", "help"] as const;

export function HeroTerminal({ locale, onOpenCommand }: HeroTerminalProps) {
  const t = copy[locale].hero;
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      cmd: "whoami",
      lines: [
        `name:     "${profile.name}"`,
        `role:     "Software Engineer Fresher"`,
        `school:   "${profile.education.school} (4th Year)"`,
        `location: "Di An, Binh Duong"`,
        `focus:    ["Python", "Spring Boot", "Odoo ERP", "Next.js"]`,
      ],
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
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    let lines: string[] = [];
    switch (cmd) {
      case "whoami":
        lines = [
          `name:     "${profile.name}"`,
          `role:     "Software Engineer Fresher"`,
          `school:   "${profile.education.school} (4th Year)"`,
          `location: "${profile.location[locale]}"`,
          `focus:    ["Python", "Spring Boot", "Odoo ERP", "Next.js"]`,
        ];
        break;
      case "intern":
        lines =
          locale === "en"
            ? [
                `company:  "${profile.internship.company}" (2026)`,
                `role:     "Software Engineering Intern"`,
                `-> Built custom Odoo ERP modules (Python ORM & XML Views)`,
                `-> Scheduled Actions for batch dormant lead reactivation`,
                `-> Python API middleware syncing HubSpot & Google Sheets`,
                `-> Role-based CRM dashboards (conversion funnels & KPIs)`,
              ]
            : [
                `company:  "${profile.internship.company}" (2026)`,
                `role:     "Thực tập sinh Kỹ thuật Phần mềm"`,
                `-> Module Odoo ERP tùy chỉnh (Python ORM & XML Views)`,
                `-> Scheduled Actions kích hoạt lại lead ngủ đông theo batch`,
                `-> Python API middleware đồng bộ HubSpot & Google Sheets`,
                `-> Dashboard CRM phân quyền (phễu chuyển đổi & KPIs)`,
              ];
        break;
      case "projects":
        lines = projects.map(
          (p) => `[${p.index}] ${p.title} (${p.year}) — ${p.stack.join(", ")}`
        );
        break;
      case "skills":
        lines = [
          `backend:   Python, Java (Spring Boot), JS/TS, Node.js, SQL, JWT`,
          `frontend:  ReactJS, Next.js, Tailwind CSS, Odoo ORM, XML Views`,
          `data/ops:  PostgreSQL, MySQL, MongoDB, Firebase, Docker, AWS IAM`,
        ];
        break;
      case "contact":
        lines = [
          `email:  ${profile.email}`,
          `phone:  ${profile.phone}`,
          `github: ${profile.githubHandle}`,
        ];
        break;
      case "help":
        lines = [
          locale === "en"
            ? `Available commands: whoami | intern | projects | skills | contact | clear`
            : `Các lệnh hỗ trợ: whoami | intern | projects | skills | contact | clear`,
        ];
        break;
      default:
        lines = [
          locale === "en"
            ? `zsh: command not found: ${cmd}. Try "help".`
            : `zsh: không tìm thấy lệnh: ${cmd}. Thử gõ "help".`,
        ];
    }

    setLogs((prev) => [...prev.slice(-4), { cmd, lines }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-dot-grid">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        {/* Left: Clean Modern Typography */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span>{t.status}</span>
          </div>

          <h1 className="text-4xl leading-[1.12] font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {t.titleStart}{" "}
            <span className="text-[var(--accent)]">{t.titleAccent}</span>{" "}
            {t.titleEnd}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {t.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] shadow-sm transition-opacity hover:opacity-90"
            >
              <span>{t.viewProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] shadow-xs transition-colors hover:border-[var(--border-hover)]"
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] shadow-xs transition-colors hover:border-[var(--border-hover)]"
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
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text)] hover:border-[var(--border-hover)]"
            >
              <Command className="h-3 w-3" />K
            </button>
          </div>
        </div>

        {/* Right: Interactive Backend/Automation Terminal */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#27272a] bg-[#0c0c0f] text-zinc-100 shadow-xl">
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
              <span className="font-mono text-[10px] text-emerald-400">ONLINE</span>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-zinc-800/80 bg-[#101014] px-4 py-2">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-indigo-500/60 hover:text-white"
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
                    <span className="text-white">{entry.cmd}</span>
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
                placeholder={
                  locale === "en"
                    ? "Type a command (e.g. intern, projects)..."
                    : "Nhập lệnh (vd: intern, projects)..."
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
