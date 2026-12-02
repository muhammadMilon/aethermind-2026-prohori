"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AppStateProvider } from "@/components/AppState";
import { TabBar } from "@/components/TabBar";

/**
 * Full-screen on phones; on desktop, a 390px device frame centred on the page.
 * The inner <main> is the scroll container so the tab bar always stays put.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLElement>(null);

  // The scroll container is inside the frame, so reset it on every route change.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col items-center md:justify-center md:py-8">
      <div className="relative flex h-dvh w-full max-w-phone flex-col overflow-hidden bg-paper-2 md:h-[844px] md:max-h-[calc(100dvh-5rem)] md:rounded-[46px] md:border-[10px] md:border-ink-2">
        <AppStateProvider>
          <main ref={scrollRef} className="phone-scroll flex-1 overflow-y-auto overscroll-contain">
            {children}
          </main>
          <TabBar />
        </AppStateProvider>
      </div>
    </div>
  );
}
