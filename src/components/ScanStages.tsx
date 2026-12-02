import { Check, LoaderCircle } from "lucide-react";
import { scanStages } from "@/data/mock";

interface ScanStagesProps {
  /** Index of the stage currently running; stages before it are complete. */
  activeIndex: number;
}

export function ScanStages({ activeIndex }: ScanStagesProps) {
  return (
    <ol className="space-y-1 rounded-2xl border border-line bg-paper p-2" aria-live="polite">
      {scanStages.map((stage, i) => {
        const done = i < activeIndex;
        const running = i === activeIndex;
        return (
          <li
            key={stage.id}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${running ? "bg-paper-2" : ""}`}
          >
            <span
              className={[
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                done ? "border-safe bg-safe text-paper" : running ? "border-brand text-brand-2" : "border-line text-line",
              ].join(" ")}
            >
              {done ? (
                <Check className="h-4 w-4 animate-rise" strokeWidth={3} aria-hidden="true" />
              ) : running ? (
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <span className="font-sans text-xs font-semibold text-soft/60">{i + 1}</span>
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p lang="bn" className={`font-bangla text-[15px] ${done || running ? "text-ink" : "text-soft/70"} ${running ? "font-semibold" : ""}`}>
                {stage.label}
              </p>
              <p className="font-sans text-[11px] uppercase tracking-wider text-soft/80">{stage.labelEn}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
