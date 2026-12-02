"use client";

import { useId, useState } from "react";
import { ArrowRight, ChevronDown, SpellCheck } from "lucide-react";
import { ui, type NormalisedPair } from "@/data/mock";

/**
 * Displays PRE-COMPUTED before → after token pairs from mock.ts.
 * No normalisation happens here — the pairs are read, never generated.
 */
export function NormalisationPanel({ pairs }: { pairs: NormalisedPair[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-paper">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-paper-2/60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-ink">
          <SpellCheck className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <span lang="bn" className="flex-1 font-bangla text-base font-semibold text-ink">
          {ui.verdict.normTitle}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-soft transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="animate-rise border-t border-line px-4 pb-4 pt-3">
          {pairs.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {pairs.map((p) => {
                const changed = p.before !== p.after;
                return (
                  <li
                    key={`${p.before}-${p.after}`}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[13px] ${
                      changed ? "border-accent bg-accent/10" : "border-line bg-paper-2/60"
                    }`}
                  >
                    <span className={changed ? "text-soft line-through decoration-accent/70" : "text-soft"}>{p.before}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-soft" aria-label="→" />
                    <span className="font-semibold text-ink">{p.after}</span>
                    {changed && p.rule && (
                      <span className="ml-0.5 rounded-full bg-paper px-1.5 py-px font-sans text-[10px] font-semibold text-soft">
                        {p.rule}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p lang="bn" className="font-bangla text-sm text-soft">
              {ui.verdict.normEmpty}
            </p>
          )}
          <p lang="bn" className="mt-3 font-bangla text-xs text-soft">
            {ui.verdict.normCaption}
          </p>
        </div>
      )}
    </section>
  );
}
