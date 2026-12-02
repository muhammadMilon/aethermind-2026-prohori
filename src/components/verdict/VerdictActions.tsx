"use client";

import { Ban, Check, Flag } from "lucide-react";
import { ui, type MessageRecord } from "@/data/mock";
import { useAppState } from "@/components/AppState";
import { fill } from "@/lib/format";

interface VerdictActionsProps {
  record: MessageRecord;
  /** Distinguishes e.g. two different fallback scans from each other. */
  recordKey: string;
}

export function VerdictActions({ record, recordKey }: VerdictActionsProps) {
  const app = useAppState();
  const reported = app.isReported(recordKey);
  const link = record.link;
  const blocked = link ? app.isBlocked(link) : false;

  const onReport = () => {
    if (reported) return;
    app.report(record, recordKey);
    app.toast(ui.verdict.toastReported);
  };

  const onBlock = () => {
    if (!link || blocked) return;
    app.block(link);
    app.toast(fill(ui.verdict.toastBlocked, { link }));
  };

  const base =
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-4 font-bangla text-[15px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed";

  return (
    <section>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReport}
          disabled={reported}
          className={`${base} ${reported ? "bg-paper-2 text-soft" : "bg-brand-2 text-paper hover:bg-brand-3"}`}
        >
          {reported ? <Check className="h-4 w-4" aria-hidden="true" /> : <Flag className="h-4 w-4" aria-hidden="true" />}
          <span lang="bn">{reported ? ui.verdict.reported : ui.verdict.report}</span>
        </button>
        <button
          type="button"
          onClick={onBlock}
          disabled={!link || blocked}
          title={!link ? ui.verdict.noLink : undefined}
          className={`${base} border ${
            !link || blocked ? "border-line bg-paper text-soft/70" : "border-danger/40 bg-paper text-danger hover:bg-danger/5"
          }`}
        >
          {blocked ? <Check className="h-4 w-4" aria-hidden="true" /> : <Ban className="h-4 w-4" aria-hidden="true" />}
          <span lang="bn">{blocked ? ui.verdict.blocked : ui.verdict.block}</span>
        </button>
      </div>
      {!link && (
        <p lang="bn" className="mt-2 text-right font-bangla text-xs text-soft">
          {ui.verdict.noLink}
        </p>
      )}
      <p lang="bn" className="mt-3 flex items-center justify-center gap-2 font-bangla text-xs text-soft">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {fill(ui.verdict.communityLive, { n: app.totalReports })}
      </p>
    </section>
  );
}
