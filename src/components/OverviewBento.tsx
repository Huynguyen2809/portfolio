"use client";

import { useEffect, useState } from "react";
import { Briefcase, Cpu, GraduationCap, MapPin } from "lucide-react";
import { copy, Locale, profile } from "@/data/portfolio";

interface OverviewBentoProps {
  locale: Locale;
}

export function OverviewBento({ locale }: OverviewBentoProps) {
  const t = copy[locale].bento;
  const [saigonTime, setSaigonTime] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setSaigonTime(fmt.format(new Date()));
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="overview" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Education */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-md">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
                  {t.eduLabel}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap className="h-4 w-4" />
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text)]">
                {profile.education.school}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {profile.education.degree[locale]}
              </p>
            </div>
            <p className="mt-4 font-mono text-[11px] font-medium text-[var(--accent)]">
              {profile.education.period[locale]}
            </p>
          </div>

          {/* Card 2: Internship */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-md">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
                  {t.expLabel}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald)]">
                  <Briefcase className="h-4 w-4" />
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text)]">
                {profile.internship.company}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {profile.internship.role[locale]}
              </p>
            </div>
            <p className="mt-4 font-mono text-[11px] font-medium text-[var(--emerald)]">
              {profile.internship.period} · Odoo &amp; Python APIs
            </p>
          </div>

          {/* Card 3: Location & Time */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-md">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
                  {t.locLabel}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subtle)] text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4" />
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text)]">
                {profile.location[locale]}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {locale === "en" ? "Vietnam (GMT+7)" : "Việt Nam (GMT+7)"}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
              <p className="font-mono text-lg font-semibold leading-none text-[var(--text)]">
                {saigonTime}
              </p>
            </div>
          </div>

          {/* Card 4: Core Focus */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-md">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
                  {t.focusLabel}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Cpu className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {t.focusItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
