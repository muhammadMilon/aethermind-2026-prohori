import { ui } from "@/data/mock";

interface WordmarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
}

/** Prohori's own mark: a watchful shield with an amber "eye". */
export function ProhoriMark({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const shield = tone === "dark" ? "#F8F6F1" : "#0C3B38";
  const inner = tone === "dark" ? "#0C3B38" : "#F8F6F1";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M16 2.5 27.5 6.6v8.6c0 7.1-4.9 12.3-11.5 14.3C9.4 27.5 4.5 22.3 4.5 15.2V6.6L16 2.5Z" fill={shield} />
      <path d="M8.6 15.4c2-3.3 4.5-5 7.4-5s5.4 1.7 7.4 5c-2 3.3-4.5 5-7.4 5s-5.4-1.7-7.4-5Z" fill={inner} />
      <circle cx="16" cy="15.4" r="2.9" fill="#E0A42E" />
    </svg>
  );
}

export function Wordmark({ tone = "light", size = "md" }: WordmarkProps) {
  const text = tone === "dark" ? "text-paper" : "text-ink";
  const sub = tone === "dark" ? "text-soft-light" : "text-soft";
  return (
    <div className="flex items-center gap-2">
      <ProhoriMark tone={tone} className={size === "sm" ? "h-6 w-6" : "h-8 w-8"} />
      <div className="leading-none">
        <span className={`font-display font-semibold tracking-tight ${text} ${size === "sm" ? "text-base" : "text-xl"}`}>
          {ui.appName}
        </span>
        <span lang="bn" className={`ml-1.5 font-bangla text-xs ${sub}`}>
          {ui.appNameBn}
        </span>
      </div>
    </div>
  );
}
