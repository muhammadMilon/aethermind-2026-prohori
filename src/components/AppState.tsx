"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { campaigns, type CampaignId, type MessageRecord } from "@/data/mock";

/**
 * App-wide LOCAL state (React useState only — nothing is persisted or sent
 * anywhere). Lets a report on the Scan screen show up on the Community
 * screen during the same session, so the mockup feels alive.
 */

interface AppState {
  totalReports: number;
  myReports: number;
  reportsFor: (id: CampaignId) => number;
  isReported: (recordKey: string) => boolean;
  isBlocked: (link: string) => boolean;
  report: (record: MessageRecord, recordKey: string) => void;
  block: (link: string) => void;
  toast: (message: string) => void;
}

const AppStateContext = createContext<AppState | null>(null);

const baseTotal = campaigns.reduce((sum, c) => sum + c.reports24h, 0);
const baseById = new Map<CampaignId, number>(campaigns.map((c) => [c.id, c.reports24h]));

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [extra, setExtra] = useState<Partial<Record<CampaignId, number>>>({});
  const [myReports, setMyReports] = useState(0);
  const [reported, setReported] = useState<string[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<{ id: number; text: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((text: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastMsg({ id: Date.now(), text });
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const report = useCallback((record: MessageRecord, recordKey: string) => {
    setReported((prev) => (prev.includes(recordKey) ? prev : [...prev, recordKey]));
    setMyReports((n) => n + 1);
    const cid = record.campaignId;
    if (cid) setExtra((prev) => ({ ...prev, [cid]: (prev[cid] ?? 0) + 1 }));
  }, []);

  const block = useCallback((link: string) => {
    setBlocked((prev) => (prev.includes(link) ? prev : [...prev, link]));
  }, []);

  const value = useMemo<AppState>(
    () => ({
      totalReports: baseTotal + myReports,
      myReports,
      reportsFor: (id) => (baseById.get(id) ?? 0) + (extra[id] ?? 0),
      isReported: (key) => reported.includes(key),
      isBlocked: (link) => blocked.includes(link),
      report,
      block,
      toast,
    }),
    [myReports, extra, reported, blocked, report, block, toast],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
      {toastMsg && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-30 flex justify-center px-5">
          <div
            key={toastMsg.id}
            role="status"
            aria-live="polite"
            className="animate-rise rounded-2xl border border-ink-2 bg-ink px-4 py-3 text-center font-bangla text-sm text-paper"
          >
            {toastMsg.text}
          </div>
        </div>
      )}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside <AppStateProvider>");
  return ctx;
}
