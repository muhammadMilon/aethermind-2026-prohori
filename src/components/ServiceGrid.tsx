"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, Lightbulb, ScanLine, ShieldAlert, Users, Workflow, X, type LucideIcon } from "lucide-react";
import { ui } from "@/data/mock";
import { toBanglaNumber } from "@/lib/format";

const icons: Record<string, { icon: LucideIcon; tint: string }> = {
  scan: { icon: ScanLine, tint: "bg-brand/10 text-brand-2" },
  latest: { icon: ShieldAlert, tint: "bg-danger/10 text-danger" },
  community: { icon: Users, tint: "bg-accent/20 text-ink" },
  how: { icon: Workflow, tint: "bg-brand/10 text-brand-2" },
  partner: { icon: Building2, tint: "bg-ink/10 text-ink" },
  tips: { icon: Lightbulb, tint: "bg-safe/10 text-safe" },
};

const tileClass =
  "flex flex-col items-center gap-2 rounded-2xl px-1 py-2 text-center transition-colors hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

/** Icon grid of shortcuts, with a local-state "Safety tips" bottom sheet. */
export function ServiceGrid() {
  const [tipsOpen, setTipsOpen] = useState(false);

  useEffect(() => {
    if (!tipsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTipsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tipsOpen]);

  return (
    <>
      <div className="grid grid-cols-3 gap-1">
        {ui.services.map((s) => {
          const { icon: Icon, tint } = icons[s.id];
          const inner = (
            <>
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span lang="bn" className="font-bangla text-xs leading-tight text-ink">
                {s.label}
              </span>
            </>
          );
          return s.href ? (
            <Link key={s.id} href={s.href} className={tileClass}>
              {inner}
            </Link>
          ) : (
            <button key={s.id} type="button" onClick={() => setTipsOpen(true)} className={tileClass}>
              {inner}
            </button>
          );
        })}
      </div>

      {tipsOpen && (
        <div className="absolute inset-0 z-40 flex items-end" role="dialog" aria-modal="true" aria-labelledby="tips-title">
          <button
            type="button"
            aria-label={ui.tips.close}
            onClick={() => setTipsOpen(false)}
            className="absolute inset-0 bg-ink-2/50"
          />
          <div className="relative w-full animate-rise rounded-t-[28px] bg-paper px-5 pb-8 pt-3">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between">
              <h2 id="tips-title" lang="bn" className="font-bangla text-lg font-semibold text-ink">
                {ui.tips.title}
              </h2>
              <button
                type="button"
                onClick={() => setTipsOpen(false)}
                aria-label={ui.tips.close}
                className="rounded-full p-1.5 text-soft hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ol className="space-y-3">
              {ui.tips.items.map((tip, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 font-bangla text-xs font-semibold text-brand-2">
                    {toBanglaNumber(i + 1)}
                  </span>
                  <p lang="bn" className="font-bangla text-[15px] leading-relaxed text-ink">
                    {tip}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
