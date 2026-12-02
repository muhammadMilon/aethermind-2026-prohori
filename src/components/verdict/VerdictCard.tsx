import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ui, type MessageRecord } from "@/data/mock";
import { VerdictBanner } from "./VerdictBanner";
import { ListenButton } from "./ListenButton";
import { EvidenceList } from "./EvidenceList";
import { NormalisationPanel } from "./NormalisationPanel";
import { VerdictActions } from "./VerdictActions";

interface VerdictCardProps {
  record: MessageRecord;
  /** Unique key for report state; defaults to the record id. */
  recordKey?: string;
}

/** The payoff: verdict, spoken-style explanation, evidence, normalisation, actions. */
export function VerdictCard({ record, recordKey }: VerdictCardProps) {
  return (
    <div className="space-y-4">
      <div className="animate-rise">
        <VerdictBanner record={record} />
      </div>

      <div className="animate-rise rounded-2xl border border-line bg-paper p-5" style={{ animationDelay: "80ms" }}>
        <p lang="bn" className="font-bangla text-[20px] leading-[1.6] text-ink">
          {record.banglaExplanation}
        </p>
        <div className="mt-4 border-t border-line pt-4">
          <ListenButton key={record.id} id={record.id} />
        </div>
      </div>

      <EvidenceList items={record.evidence} />

      <Link
        href="/how"
        className="flex items-center justify-end gap-1.5 px-1 font-bangla text-sm font-semibold text-brand-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span lang="bn">{ui.verdict.howDecided}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>

      <div className="animate-rise" style={{ animationDelay: "200ms" }}>
        <NormalisationPanel pairs={record.normalisedPairs} />
      </div>

      <div className="animate-rise pt-1" style={{ animationDelay: "260ms" }}>
        <VerdictActions record={record} recordKey={recordKey ?? record.id} />
      </div>
    </div>
  );
}
