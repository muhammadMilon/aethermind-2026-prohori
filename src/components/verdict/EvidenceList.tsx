import {
  BadgeCheck,
  Banknote,
  CircleCheck,
  Gift,
  Globe,
  KeyRound,
  Link2,
  MessageSquareWarning,
  Receipt,
  Scale,
  SpellCheck,
  Timer,
  TriangleAlert,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ui, type EvidenceIcon, type EvidenceItem, type EvidenceStatus } from "@/data/mock";

const iconFor: Record<EvidenceIcon, LucideIcon> = {
  domain: Globe,
  typosquat: SpellCheck,
  redirect: Link2,
  pin: KeyRound,
  otp: MessageSquareWarning,
  sender: UserRound,
  community: Users,
  policy: Scale,
  urgency: Timer,
  prize: Gift,
  fee: Banknote,
  receipt: Receipt,
};

const statusStyle: Record<EvidenceStatus, { chip: string; mark: LucideIcon; markClass: string }> = {
  fail: { chip: "bg-danger/10 text-danger", mark: TriangleAlert, markClass: "text-danger" },
  warn: { chip: "bg-accent/20 text-ink", mark: TriangleAlert, markClass: "text-accent" },
  pass: { chip: "bg-safe/10 text-safe", mark: CircleCheck, markClass: "text-safe" },
  rule: { chip: "bg-brand/10 text-brand-2", mark: BadgeCheck, markClass: "text-brand-2" },
};

export function EvidenceList({ items }: { items: EvidenceItem[] }) {
  return (
    <section aria-labelledby="evidence-title">
      <div className="mb-3 flex items-baseline justify-between px-1">
        <h3 id="evidence-title" lang="bn" className="font-bangla text-lg font-semibold text-ink">
          {ui.verdict.evidenceTitle}
        </h3>
        <p lang="bn" className="font-bangla text-xs text-soft">
          {ui.verdict.evidenceSub}
        </p>
      </div>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {items.map((item, i) => {
          const s = statusStyle[item.status];
          const Icon = iconFor[item.icon];
          const Mark = s.mark;
          return (
            <li
              key={`${item.label}-${i}`}
              className="flex animate-rise items-start gap-3 px-4 py-3.5"
              style={{ animationDelay: `${120 + i * 70}ms` }}
            >
              <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${s.chip}`}>
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div lang="bn" className="min-w-0 flex-1 font-bangla">
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="break-words text-sm text-soft">{item.value}</p>
              </div>
              <Mark className={`mt-1 h-[18px] w-[18px] shrink-0 ${s.markClass}`} aria-hidden="true" />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
