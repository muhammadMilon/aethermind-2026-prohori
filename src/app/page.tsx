import { KeyRound, ShieldCheck, UserRound } from "lucide-react";
import { messages, ui } from "@/data/mock";
import { Wordmark } from "@/components/Wordmark";
import { MessageCard } from "@/components/MessageCard";
import { ServiceGrid } from "@/components/ServiceGrid";

export default function InboxPage() {
  return (
    <div className="pb-8">
      {/* Brand header with curved bottom */}
      <header className="rounded-b-[32px] bg-gradient-to-br from-brand via-brand-2 to-brand-3 px-5 pb-20 pt-5 text-paper">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper/40 bg-paper/15">
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p lang="bn" className="font-bangla text-xs text-paper/75">
                {ui.inbox.greeting}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/15 px-2.5 py-0.5 font-bangla text-xs font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span lang="bn">{ui.inbox.protectionOn}</span>
              </span>
            </div>
          </div>
          <Wordmark tone="dark" size="sm" />
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-paper/10 px-4 py-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
          <p lang="bn" className="font-bangla text-sm leading-relaxed">
            {ui.inbox.stat}
          </p>
        </div>
      </header>

      <div className="space-y-5 px-4">
        {/* Service grid card overlapping the header */}
        <section className="-mt-14 rounded-3xl border border-line bg-paper p-3">
          <ServiceGrid />
        </section>

        {/* Safety banner */}
        <section className="flex items-center gap-4 overflow-hidden rounded-3xl bg-accent p-4 text-ink-2">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-paper/40">
            <KeyRound className="h-6 w-6" aria-hidden="true" />
          </span>
          <div lang="bn" className="font-bangla">
            <p className="text-base font-semibold">{ui.inbox.bannerTitle}</p>
            <p className="text-xs leading-relaxed text-ink-2/80">{ui.inbox.bannerBody}</p>
          </div>
        </section>

        <section aria-labelledby="inbox-title">
          <h2 id="inbox-title" lang="bn" className="mb-3 px-1 font-bangla text-lg font-semibold text-ink">
            {ui.inbox.title}
          </h2>
          <ul className="space-y-3">
            {messages.map((m) => (
              <li key={m.id}>
                <MessageCard message={m} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
