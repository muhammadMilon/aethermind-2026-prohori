import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, Smartphone } from "lucide-react";
import { messages, ui } from "@/data/mock";
import { getMessageById } from "@/lib/match";
import { PageHeader } from "@/components/PageHeader";
import { VerdictCard } from "@/components/verdict/VerdictCard";

// Every message page is pre-rendered at build time from the mock file.
export const dynamicParams = false;

export function generateStaticParams(): { id: string }[] {
  return messages.map((m) => ({ id: m.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const message = getMessageById(id);
  return { title: message ? `${message.sender} · Prohori` : "Prohori" };
}

export default async function MessagePage({ params }: PageProps) {
  const { id } = await params;
  const message = getMessageById(id);
  if (!message) notFound();

  const SenderIcon = /^[+\d]/.test(message.sender) ? Smartphone : Building2;

  return (
    <div className="pb-8">
      <PageHeader title={message.sender} backHref="/" backLabel={ui.message.back} />

      <div className="space-y-5 px-4 pt-5">
        <section aria-label={ui.message.original}>
          <p lang="bn" className="mb-2 px-1 font-bangla text-xs text-soft">
            {ui.message.original}
          </p>
          <div className="rounded-2xl rounded-tl-md border border-line bg-paper p-4">
            <div className="mb-2 flex items-center gap-2 text-soft">
              <SenderIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-sans text-xs font-semibold">{message.sender}</span>
              <span lang="bn" className="ml-auto font-bangla text-xs">
                {message.timeAgo}
              </span>
            </div>
            <p className="break-words font-sans text-[15px] leading-relaxed text-ink">{message.text}</p>
          </div>
        </section>

        <VerdictCard record={message} />
      </div>
    </div>
  );
}
