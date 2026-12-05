"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { copy, Locale, profile } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface ContactFooterProps {
  locale: Locale;
  onNotify: (msg: string) => void;
}

export function ContactFooter({ locale, onNotify }: ContactFooterProps) {
  const t = copy[locale].contact;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(profile.email, `mailto:${profile.email}`);
    if (ok) {
      setCopied(true);
      onNotify(locale === "en" ? "Email copied to clipboard" : "Đã sao chép email");
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact">
      <div className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
              {t.heading}
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
              {t.subtext}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-[var(--text)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              {t.emailBtn}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--text)] transition-colors hover:border-[var(--border-hover)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span>{t.copyBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 {profile.name}</span>
            <span>·</span>
            <span>{profile.email}</span>
            <span>·</span>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="hover:text-[var(--text)]"
            >
              {profile.phone}
            </a>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
