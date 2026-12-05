"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { copy, Locale, profile, projects } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface HeroTerminalProps {
  locale: Locale;
  onNotify: (msg: string) => void;
}

interface LogEntry {
  cmd: string;
  lines: string[];
}

const COMMANDS = ["whoami", "intern", "projects", "skills", "contact", "clear"] as const;

export function HeroTerminal({ locale, onNotify }: HeroTerminalProps) {
  const t = copy[locale].hero;
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      cmd: "whoami",
      lines: [
        `name:     ${profile.name}`,
        `role:     Software Engineer Fresher`,
        `school:   ${profile.education.school} (4th Year)`,
        `location: Di An, Binh Duong`,
        `focus:    Python, Spring Boot, Odoo ERP, Next.js`,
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
    const ok = await copyToClipboard(profile.email, `mailto:${profile.email}`);
    if (ok) {
      setCopied(true);
      onNotify(locale === "en" ? "Email copied to clipboard" : "Đã sao chép email");
      setTimeout(() => setCopied(false), 2000);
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
          `name:     ${profile.name}`,
          `role:     Software Engineer Fresher`,
          `school:   ${profile.education.school} (4th Year)`,
          `location: ${profile.location[locale]}`,
          `focus:    Python, Spring Boot, Odoo ERP, Next.js`,
        ];
        break;
      case "intern":
        lines =
          locale === "en"
            ? [
                `${profile.internship.company} (2026) — Software Engineering Intern`,
                `- Custom Odoo ERP modules (Python ORM & XML Views)`,
                `- Scheduled Actions for batch dormant lead reactivation`,
                `- Python API middleware syncing HubSpot & Google Sheets`,
                `- Role-based CRM dashboards (conversion funnels & KPIs)`,
              ]
            : [
                `${profile.internship.company} (2026) — Thực tập sinh Kỹ thuật Phần mềm`,
                `- Module Odoo ERP tùy chỉnh (Python ORM & XML Views)`,
                `- Scheduled Actions kích hoạt lại lead ngủ đông theo batch`,
                `- Python API middleware đồng bộ HubSpot & Google Sheets`,
                `- Dashboard CRM phân quyền (phễu chuyển đổi & KPIs)`,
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
            ? `commands: whoami | intern | projects | skills | contact | clear`
            : `lệnh hỗ trợ: whoami | intern | projects | skills | contact | clear`,
        ];
        break;
      default:
        lines = [
          locale === "en"
            ? `command not found: ${cmd}. Try "help".`
            : `không tìm thấy lệnh: ${cmd}. Thử gõ "help".`,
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
    <section className="border-b border-[var(--border)]">
      <div className="mx-auto grid max-w-5xl items-start gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12">
        {/* Left: Clean Editorial Intro */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-[var(--accent)]">
            {t.status} · {profile.location[locale]}
          </p>

          <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            {profile.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
            {t.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-[var(--text)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              {t.viewProjects}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span>{t.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>
          </div>
        </div>

        {/* Right: Minimal Terminal */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#141416] text-zinc-200">
            <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2">
              <span className="font-mono text-[11px] text-zinc-400">
                huy-nguyen — zsh
              </span>
              <div className="flex flex-wrap gap-1">
                {COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={scrollRef}
              className="terminal-scroll h-56 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {logs.length === 0 ? (
                <div className="text-zinc-500">
                  {locale === "en" ? 'Cleared. Type "help".' : 'Đã xóa. Gõ "help".'}
                </div>
              ) : (
                logs.map((entry, idx) => (
                  <div key={idx} className="mb-3 last:mb-0">
                    <div className="text-zinc-400">
                      <span className="text-zinc-500">$ </span>
                      <span className="text-zinc-100">{entry.cmd}</span>
                    </div>
                    <div className="mt-1 space-y-0.5 pl-3 text-zinc-300">
                      {entry.lines.map((line, lIdx) => (
                        <div key={lIdx} className="break-words">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-800 px-4 py-2 font-mono text-xs"
            >
              <span className="text-zinc-500">$</span>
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
                    ? "Type a command (intern, projects, clear)..."
                    : "Nhập lệnh (intern, projects, clear)..."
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
