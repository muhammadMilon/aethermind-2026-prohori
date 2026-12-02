import { ShieldAlert, ShieldCheck, ShieldQuestionMark, type LucideIcon } from "lucide-react";
import type { Verdict } from "@/data/mock";

/** Visual treatment per verdict. Danger and safe colours are used ONLY here. */
export interface VerdictStyle {
  icon: LucideIcon;
  banner: string;
  bannerSub: string;
  pill: string;
  meterTrack: string;
  meterFill: string;
  dot: string;
}

export const verdictStyles: Record<Verdict, VerdictStyle> = {
  scam: {
    icon: ShieldAlert,
    banner: "bg-danger text-paper",
    bannerSub: "text-paper/80",
    pill: "bg-danger text-paper",
    meterTrack: "bg-paper/25",
    meterFill: "bg-paper",
    dot: "bg-danger",
  },
  suspicious: {
    icon: ShieldQuestionMark,
    banner: "bg-accent text-ink-2",
    bannerSub: "text-ink-2/75",
    pill: "bg-accent text-ink-2",
    meterTrack: "bg-ink-2/15",
    meterFill: "bg-ink-2",
    dot: "bg-accent",
  },
  safe: {
    icon: ShieldCheck,
    banner: "bg-safe text-paper",
    bannerSub: "text-paper/80",
    pill: "bg-safe text-paper",
    meterTrack: "bg-paper/25",
    meterFill: "bg-paper",
    dot: "bg-safe",
  },
};
