"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { ui } from "@/data/mock";

const PLAY_MS = 3000;
// Fixed bar heights so the waveform looks like speech, not a test pattern.
const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.4, 0.9, 0.55, 0.75, 0.35, 0.85, 0.5, 0.65, 0.95, 0.45, 0.7];

/**
 * VISUAL MOCK ONLY. No text-to-speech API is called and no audio plays —
 * pressing the button animates a waveform and a 3-second progress bar.
 */
export function ListenButton() {
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const play = () => {
    if (timer.current) clearTimeout(timer.current);
    setRun((r) => r + 1);
    setPlaying(true);
    timer.current = setTimeout(() => setPlaying(false), PLAY_MS);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={play}
        aria-pressed={playing}
        className={[
          "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 font-bangla text-sm font-semibold transition-colors",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          playing ? "border-brand-2 bg-brand-2 text-paper" : "border-ink/20 bg-paper text-ink hover:bg-paper-2",
        ].join(" ")}
      >
        <Volume2 className="h-4 w-4" aria-hidden="true" />
        <span lang="bn">{playing ? ui.verdict.listening : ui.verdict.listen}</span>
      </button>

      <div className="min-w-0 flex-1" aria-hidden="true">
        <div className="flex h-7 items-center gap-[3px]">
          {BARS.map((h, i) => (
            <span
              key={i}
              className={`w-[3px] origin-center rounded-full transition-colors ${playing ? "animate-wave bg-accent" : "bg-line"}`}
              style={{
                height: `${Math.round(h * 100)}%`,
                animationDelay: `${(i % 6) * 0.11}s`,
                transform: playing ? undefined : "scaleY(0.35)",
              }}
            />
          ))}
        </div>
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-line/70">
          {playing && <div key={run} className="h-full animate-fill rounded-full bg-brand" />}
        </div>
      </div>
    </div>
  );
}
