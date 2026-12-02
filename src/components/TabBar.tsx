"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, ScanLine, Users, type LucideIcon } from "lucide-react";
import { ui } from "@/data/mock";

interface Tab {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: (path: string) => boolean;
}

const inbox: Tab = { href: "/", label: ui.tabs.inbox, icon: Inbox, isActive: (p) => p === "/" || p.startsWith("/message") };
const community: Tab = { href: "/community", label: ui.tabs.community, icon: Users, isActive: (p) => p.startsWith("/community") };

function SideTab({ tab, pathname }: { tab: Tab; pathname: string }) {
  const active = tab.isActive(pathname);
  const Icon = tab.icon;
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      className="flex flex-col items-center gap-1 rounded-2xl py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Icon className={`h-[22px] w-[22px] ${active ? "text-brand-2" : "text-soft"}`} strokeWidth={active ? 2.25 : 1.75} aria-hidden="true" />
      <span lang="bn" className={`font-bangla text-xs ${active ? "font-semibold text-brand-2" : "text-soft"}`}>
        {tab.label}
      </span>
    </Link>
  );
}

/** Bottom navigation with a raised centre Scan button, as in mobile-money apps. */
export function TabBar() {
  const pathname = usePathname() ?? "/";
  const scanActive = pathname.startsWith("/scan");

  return (
    <nav className="relative z-20 border-t border-line bg-paper px-4 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-3 items-end">
        <SideTab tab={inbox} pathname={pathname} />
        <Link
          href="/scan"
          aria-current={scanActive ? "page" : undefined}
          className="group -mt-7 flex flex-col items-center gap-1 pb-2 focus-visible:outline-none"
        >
          <span
            className={[
              "flex h-[60px] w-[60px] items-center justify-center rounded-full border-4 border-paper text-paper transition-transform group-active:scale-95",
              "group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-accent",
              scanActive ? "bg-accent text-ink-2" : "bg-gradient-to-br from-brand to-brand-3",
            ].join(" ")}
          >
            <ScanLine className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
          </span>
          <span lang="bn" className={`font-bangla text-xs ${scanActive ? "font-semibold text-brand-2" : "text-soft"}`}>
            {ui.tabs.scan}
          </span>
        </Link>
        <SideTab tab={community} pathname={pathname} />
      </div>
    </nav>
  );
}
