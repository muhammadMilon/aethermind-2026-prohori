import Link from "next/link";
import { Building2, Smartphone } from "lucide-react";
import type { MessageRecord } from "@/data/mock";
import { VerdictPill } from "@/components/verdict/VerdictPill";
import { verdictStyles } from "@/components/verdict/styles";

/** Senders that are names rather than phone numbers are shown as organisations. */
function isNamedSender(sender: string): boolean {
  return !/^[+\d]/.test(sender);
}

export function MessageCard({ message }: { message: MessageRecord }) {
  const named = isNamedSender(message.sender);
  const SenderIcon = named ? Building2 : Smartphone;
  const style = verdictStyles[message.verdict];

  return (
    <Link
      href={`/message/${message.id}`}
      className="group relative block overflow-hidden rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-soft-light hover:bg-paper-2/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className={`absolute inset-y-0 left-0 w-1 ${style.dot}`} aria-hidden="true" />
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-2 text-ink">
          <SenderIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1 truncate font-sans text-[15px] font-semibold text-ink">{message.sender}</span>
        <span lang="bn" className="shrink-0 font-bangla text-xs text-soft">
          {message.timeAgo}
        </span>
      </div>
      <p className="mt-2.5 line-clamp-2 font-sans text-sm leading-relaxed text-soft">{message.text}</p>
      <div className="mt-3">
        <VerdictPill verdict={message.verdict} />
      </div>
    </Link>
  );
}
