"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { copy, Locale, profile } from "@/data/portfolio";

interface ContactFooterProps {
  locale: Locale;
}

export function ContactFooter({ locale }: ContactFooterProps) {
  const t = copy[locale].contact;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[var(--surface-subtle)]/50">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-12 md:px-8">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm md:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
                {t.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                {t.subtext}
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] shadow-xs transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.emailBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] shadow-xs transition-colors hover:border-[var(--border-hover)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--emerald)]" />
                      <span>{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
                <span>{profile.email}</span>
                <span>·</span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1 hover:text-[var(--text)]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{profile.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 {profile.name}. {t.footerNote}
          </p>

          <div className="flex items-center gap-5 font-mono">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <span>{profile.location[locale]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

