"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, ScanLine, X } from "lucide-react";
import { scanPresets, scanStages, ui, type MessageRecord } from "@/data/mock";
import { findMockResult } from "@/lib/match";
import { PageHeader } from "@/components/PageHeader";
import { ScanStages } from "@/components/ScanStages";
import { VerdictCard } from "@/components/verdict/VerdictCard";

type Phase = "idle" | "running" | "done";

const PAUSE_BEFORE_REVEAL_MS = 250;

export function ScanScreen() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [activeStage, setActiveStage] = useState(0);
  const [result, setResult] = useState<MessageRecord | null>(null);
  const [scanCount, setScanCount] = useState(0);
  const [nudge, setNudge] = useState(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stagesRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (phase === "running") stagesRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (phase === "done") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase]);

  // Share-to-scan: when the installed PWA is picked from Android's share sheet,
  // the manifest's share_target opens /scan?text=…  We only prefill the box —
  // reading the URL in the browser; nothing is sent anywhere.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = ["title", "text", "url"]
      .map((key) => params.get(key)?.trim())
      .filter(Boolean)
      .join("\n");
    if (shared) setText(shared);
  }, []);

  const reset = (nextText: string) => {
    clearTimers();
    setText(nextText);
    setPhase("idle");
    setActiveStage(0);
    setResult(null);
    setNudge(false);
  };

  const runCheck = () => {
    if (phase === "running") return;
    if (!text.trim()) {
      setNudge(true);
      inputRef.current?.focus();
      return;
    }

    clearTimers();
    // Pure lookup into the pre-computed mock dataset — no analysis happens.
    const next = findMockResult(text);
    setResult(next);
    setNudge(false);
    setActiveStage(0);
    setPhase("running");

    // Staged reveal: a setTimeout chain that advances one stage at a time.
    let elapsed = 0;
    scanStages.forEach((stage, i) => {
      elapsed += stage.durationMs;
      timers.current.push(setTimeout(() => setActiveStage(i + 1), elapsed));
    });
    timers.current.push(
      setTimeout(() => {
        setScanCount((c) => c + 1);
        setPhase("done");
      }, elapsed + PAUSE_BEFORE_REVEAL_MS),
    );
  };

  const running = phase === "running";

  return (
    <div className="pb-8">
      <PageHeader title={ui.scan.title} subtitle={ui.scan.subtitle} />

      <div className="space-y-5 px-4 pt-5">
        {/* Input */}
        <section className="space-y-3">
          <div
            className={`relative rounded-2xl border bg-paper transition-colors focus-within:border-brand ${
              nudge ? "border-accent" : "border-line"
            }`}
          >
            <label htmlFor="scan-input" className="sr-only">
              {ui.scan.placeholder}
            </label>
            <textarea
              id="scan-input"
              ref={inputRef}
              value={text}
              onChange={(e) => (phase === "done" ? reset(e.target.value) : setText(e.target.value))}
              readOnly={running}
              rows={5}
              placeholder={ui.scan.placeholder}
              className="block w-full resize-none rounded-2xl bg-transparent px-4 pb-4 pt-3.5 pr-11 font-sans text-[15px] leading-relaxed text-ink placeholder:font-bangla placeholder:text-soft/70 focus:outline-none"
            />
            {text && !running && (
              <button
                type="button"
                onClick={() => reset("")}
                aria-label={ui.scan.clear}
                className="absolute right-2.5 top-2.5 rounded-full p-1.5 text-soft hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {nudge && (
            <p lang="bn" role="alert" className="animate-rise px-1 font-bangla text-sm text-ink">
              {ui.scan.emptyNudge}
            </p>
          )}

          <div>
            <p lang="bn" className="mb-2 px-1 font-bangla text-xs text-soft">
              {ui.scan.presetsLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {scanPresets.map((preset) => {
                const selected = text === preset.text;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={running}
                    onClick={() => reset(preset.text)}
                    aria-pressed={selected}
                    className={[
                      "rounded-full border px-3.5 py-2 font-bangla text-sm transition-colors disabled:opacity-50",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      selected ? "border-brand-2 bg-brand-2 text-paper" : "border-line bg-paper text-ink hover:bg-paper-2",
                    ].join(" ")}
                  >
                    <span lang="bn">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={runCheck}
            disabled={running}
            className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-brand to-brand-2 px-5 font-bangla text-[17px] font-semibold text-paper transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:from-brand-2 disabled:to-brand-3"
          >
            <ScanLine className={`h-5 w-5 ${running ? "animate-pulse text-accent" : ""}`} aria-hidden="true" />
            <span lang="bn">{running ? ui.scan.checking : ui.scan.check}</span>
          </button>
        </section>

        {/* Staged fake analysis */}
        {phase !== "idle" && (
          <div ref={stagesRef} className="animate-rise scroll-mt-4">
            <ScanStages activeIndex={running ? activeStage : scanStages.length} />
          </div>
        )}

        {/* Verdict */}
        {phase === "done" && result && (
          <div ref={resultRef} className="scroll-mt-4 space-y-5">
            <VerdictCard record={result} recordKey={`scan-${scanCount}-${result.id}`} />
            <button
              type="button"
              onClick={() => {
                reset("");
                inputRef.current?.focus();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-paper-2/60 py-3.5 font-bangla text-sm font-semibold text-ink hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span lang="bn">{ui.scan.again}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
