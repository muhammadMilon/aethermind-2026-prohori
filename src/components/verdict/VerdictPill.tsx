import { verdictMeta, type Verdict } from "@/data/mock";
import { verdictStyles } from "./styles";

export function VerdictPill({ verdict }: { verdict: Verdict }) {
  const style = verdictStyles[verdict];
  const meta = verdictMeta[verdict];
  const Icon = style.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full py-1 pl-2 pr-2.5 text-xs ${style.pill}`}
      aria-label={`${meta.bn} (${meta.en})`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
      <span lang="bn" className="font-bangla font-semibold leading-none">
        {meta.bn}
      </span>
      <span className="font-sans text-[10px] font-semibold uppercase leading-none tracking-wider opacity-80">
        {meta.en}
      </span>
    </span>
  );
}
