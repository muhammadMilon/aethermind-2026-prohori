import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ProhoriMark } from "@/components/Wordmark";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
}

/** Brand-coloured app header with a curved bottom edge. */
export function PageHeader({ title, subtitle, backHref, backLabel }: PageHeaderProps) {
  return (
    <header className="rounded-b-[28px] bg-gradient-to-br from-brand via-brand-2 to-brand-3 px-5 pb-6 pt-5 text-paper">
      <div className="flex items-center justify-between">
        {backHref ? (
          <Link
            href={backHref}
            className="-ml-1.5 inline-flex items-center gap-1 rounded-full bg-paper/10 py-1 pl-1.5 pr-3 font-bangla text-sm text-paper hover:bg-paper/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span lang="bn">{backLabel}</span>
          </Link>
        ) : (
          <span />
        )}
        <ProhoriMark tone="dark" className="h-7 w-7" />
      </div>
      <h1 lang="bn" className="mt-4 font-display text-[24px] font-semibold leading-snug">
        {title}
      </h1>
      {subtitle && (
        <p lang="bn" className="mt-1 font-bangla text-sm text-paper/80">
          {subtitle}
        </p>
      )}
    </header>
  );
}
