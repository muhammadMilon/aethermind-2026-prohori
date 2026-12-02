import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Building2, ClipboardPaste, Code2, Info, Share2, Users, type LucideIcon } from "lucide-react";
import { how, ownerLabel, type IntakeChannel, type StepOwner } from "@/data/platform";
import { PageHeader } from "@/components/PageHeader";
import { toBanglaNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "How it works · Prohori",
};

const intakeIcon: Record<IntakeChannel["id"], LucideIcon> = {
  share: Share2,
  paste: ClipboardPaste,
  api: Building2,
};

const ownerStyle: Record<StepOwner, { icon: LucideIcon; chip: string; dot: string }> = {
  ours: { icon: Code2, chip: "bg-brand/10 text-brand-2", dot: "border-brand bg-brand text-paper" },
  llm: { icon: Bot, chip: "bg-accent/20 text-ink", dot: "border-accent bg-accent text-ink-2" },
  community: { icon: Users, chip: "bg-safe/10 text-safe", dot: "border-safe bg-safe text-paper" },
};

/** Static explainer of the planned pipeline. Nothing on this page runs. */
export default function HowPage() {
  return (
    <div className="pb-8">
      <PageHeader title={how.title} subtitle={how.subtitle} backHref="/" backLabel="ইনবক্সে ফিরুন" />

      <div className="space-y-6 px-4 pt-5">
        {/* Intake channels */}
        <section aria-labelledby="intake-title">
          <h2 id="intake-title" lang="bn" className="mb-3 px-1 font-bangla text-lg font-semibold text-ink">
            {how.intakeTitle}
          </h2>
          <ul className="grid gap-2.5">
            {how.intake.map((c) => {
              const Icon = intakeIcon[c.id];
              return (
                <li key={c.id} className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-ink">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div lang="bn" className="min-w-0 font-bangla">
                    <p className="text-sm font-semibold text-ink">{c.title}</p>
                    <p className="text-sm text-soft">{c.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Pipeline */}
        <section aria-labelledby="pipeline-title">
          <h2 id="pipeline-title" lang="bn" className="mb-3 px-1 font-bangla text-lg font-semibold text-ink">
            {how.pipelineTitle}
          </h2>

          <div className="mb-3 flex flex-wrap gap-2 px-1">
            {(Object.keys(ownerLabel) as StepOwner[]).map((o) => {
              const s = ownerStyle[o];
              const Icon = s.icon;
              return (
                <span key={o} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.chip}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-sans">{ownerLabel[o].en}</span>
                </span>
              );
            })}
          </div>

          <ol className="relative space-y-3">
            {how.pipeline.map((step, i) => {
              const s = ownerStyle[step.owner];
              const last = i === how.pipeline.length - 1;
              return (
                <li key={step.id} className="relative flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-bangla text-sm font-semibold ${s.dot}`}
                    >
                      {toBanglaNumber(i + 1)}
                    </span>
                    {!last && <span className="mt-1 w-0.5 flex-1 bg-line" aria-hidden="true" />}
                  </div>
                  <div className="min-w-0 flex-1 rounded-2xl border border-line bg-paper p-4">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-soft">{step.titleEn}</p>
                    <p lang="bn" className="font-bangla text-base font-semibold text-ink">
                      {step.title}
                    </p>
                    <p lang="bn" className="mt-1 font-bangla text-sm leading-relaxed text-soft">
                      {step.body}
                    </p>
                    {"example" in step && step.example && (
                      <p className="mt-2 rounded-lg bg-paper-2 px-3 py-2 font-mono text-[12px] text-ink">{step.example}</p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {step.tags.map((t) => (
                        <span key={t} className={`rounded-full px-2 py-0.5 font-sans text-[11px] font-semibold ${s.chip}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Why not a wrapper */}
        <section className="rounded-3xl bg-gradient-to-br from-ink via-ink-2 to-ink-2 p-5 text-paper">
          <h2 lang="bn" className="font-bangla text-lg font-semibold">
            {how.whyTitle}
          </h2>
          <ul className="mt-3 space-y-2.5">
            {how.why.map((w) => (
              <li key={w} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <p lang="bn" className="font-bangla text-sm leading-relaxed text-paper/90">
                  {w}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <Link
          href="/partner"
          className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3.5 font-bangla text-sm font-semibold text-ink hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span lang="bn">{how.partnerCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <p lang="bn" className="flex gap-2 px-1 font-bangla text-xs text-soft">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {how.note}
        </p>
      </div>
    </div>
  );
}
