"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { ui } from "@/data/mock";

const FALLBACK_MS = 3000;
// Fixed bar heights so the waveform looks like speech, not a test pattern.
const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.4, 0.9, 0.55, 0.75, 0.35, 0.85, 0.5, 0.65, 0.95, 0.45, 0.7];

interface ListenButtonProps {
  /** Message id; plays the pre-recorded clip at /audio/{id}.mp3. */
  id: string;
}

/**
 * Plays a PRE-RECORDED human voice clip (a static file in public/audio/).
 * No text-to-speech, no API and no network call beyond loading the file
 * from this site. If the clip is missing or cannot play, the button falls
 * back to the 3-second visual animation.
 */
export function ListenButton({ id }: ListenButtonProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fallbackRun, setFallbackRun] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    if (audio.current) {
      audio.current.pause();
      audio.current.currentTime = 0;
    }
    setPlaying(false);
    setProgress(0);
  };

  // Stop when the message changes or the card unmounts.
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
      audio.current?.pause();
      audio.current = null;
    };
  }, [id]);

  const playAnimationOnly = () => {
    setFallbackRun((r) => r + 1);
    setPlaying(true);
    timer.current = setTimeout(() => {
      setPlaying(false);
      setProgress(0);
    }, FALLBACK_MS);
  };

  const play = () => {
    if (playing) {
      stop();
      return;
    }
    if (!audio.current) {
      const a = new Audio(`/audio/${id}.mp3`);
      a.preload = "auto";
      a.addEventListener("timeupdate", () => {
        if (a.duration) setProgress(a.currentTime / a.duration);
      });
      a.addEventListener("ended", () => {
        setPlaying(false);
        setProgress(0);
      });
      audio.current = a;
    }
    setProgress(0);
    setPlaying(true);
    audio.current.currentTime = 0;
    audio.current.play().catch(() => {
      audio.current = null;
      playAnimationOnly();
    });
  };

  const usingAudio = playing && audio.current !== null;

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
          {usingAudio ? (
            <div className="h-full rounded-full bg-brand transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
          ) : (
            playing && <div key={fallbackRun} className="h-full animate-fill rounded-full bg-brand" />
          )}
        </div>
      </div>
    </div>
  );
}
