import { verdictMeta, type MessageRecord } from "@/data/mock";
import { verdictStyles } from "./styles";

export function VerdictBanner({ record }: { record: MessageRecord }) {
  const style = verdictStyles[record.verdict];
  const meta = verdictMeta[record.verdict];
  const Icon = style.icon;

  return (
    <div className={`rounded-2xl p-5 ${style.banner}`} role="alert" aria-label={`${meta.bn} — ${meta.en}`}>
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-2/10">
          <Icon className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] opacity-80">{meta.en}</p>
          <p lang="bn" className="font-bangla text-[30px] font-semibold leading-tight">
            {meta.bn}
          </p>
          <p lang="bn" className={`font-bangla text-sm ${style.bannerSub}`}>
            {meta.hint}
          </p>
        </div>
      </div>

    </div>
  );
}
