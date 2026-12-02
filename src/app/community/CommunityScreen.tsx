"use client";

import { Minus, Radio, TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { campaigns, trendLabels, ui, type Trend } from "@/data/mock";
import { useAppState } from "@/components/AppState";
import { PageHeader } from "@/components/PageHeader";
import { fill } from "@/lib/format";

const trendStyle: Record<Trend, { icon: LucideIcon; className: string }> = {
  up: { icon: TrendingUp, className: "bg-danger/10 text-danger" },
  down: { icon: TrendingDown, className: "bg-safe/10 text-safe" },
  flat: { icon: Minus, className: "bg-paper-2 text-soft" },
};

export function CommunityScreen() {
  const app = useAppState();
  const rows = campaigns
    .map((c) => ({ ...c, count: app.reportsFor(c.id) }))
    .sort((a, b) => b.count - a.count);
  const max = Math.max(...rows.map((r) => r.count));

  return (
    <div className="pb-8">
      <PageHeader title={ui.community.title} subtitle={ui.community.subtitle} />

      <div className="space-y-5 px-4 pt-5">
        <section className="rounded-3xl bg-gradient-to-br from-ink via-ink-2 to-ink-2 p-5 text-paper">
          <div className="flex items-center gap-2 text-soft-light">
            <Radio className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em]">Live · 24h</span>
          </div>
          <p lang="bn" className="mt-2 font-bangla text-[26px] font-semibold leading-snug">
            {fill(ui.community.stat, { n: app.totalReports })}
          </p>
          <p lang="bn" className="mt-1 font-bangla text-sm text-soft-light">
            {ui.community.statSub}
          </p>
          {app.myReports > 0 && (
            <p lang="bn" className="mt-4 inline-flex animate-rise rounded-full bg-accent px-3 py-1 font-bangla text-xs font-semibold text-ink-2">
              {fill(ui.community.yourReports, { n: app.myReports })}
            </p>
          )}
        </section>

        <section aria-labelledby="campaigns-title">
          <h2 id="campaigns-title" lang="bn" className="mb-3 px-1 font-bangla text-lg font-semibold text-ink">
            {ui.community.campaignsTitle}
          </h2>
          <ul className="space-y-3">
            {rows.map((c) => {
              const t = trendStyle[c.trend];
              const TrendIcon = t.icon;
              return (
                <li key={c.id} className="rounded-2xl border border-line bg-paper p-4">
                  <div className="flex items-start gap-3">
                    <div lang="bn" className="min-w-0 flex-1 font-bangla">
                      <p className="text-[15px] font-semibold leading-snug text-ink">{c.name}</p>
                      <p className="mt-1 text-xs text-soft">
                        <span className="rounded-full bg-paper-2 px-2 py-0.5 text-ink">{c.tag}</span>
                        <span className="ml-2">
                          {ui.community.lastSeen} {c.lastSeen}
                        </span>
                      </p>
                    </div>
                    <span
                      lang="bn"
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-bangla text-xs font-semibold ${t.className}`}
                    >
                      <TrendIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {trendLabels[c.trend]}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                      <div
                        className="h-full rounded-full bg-brand transition-[width] duration-500"
                        style={{ width: `${Math.round((c.count / max) * 100)}%` }}
                      />
                    </div>
                    <span lang="bn" className="shrink-0 font-bangla text-sm font-semibold text-ink">
                      {fill(ui.community.reports, { n: c.count })}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
