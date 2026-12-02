import { fallbackResult, messages, scanPresets, type MessageRecord } from "@/data/mock";

/**
 * MOCK LOOKUP ONLY. This is not a classifier, not a normaliser and not a
 * scam-detection rule of any kind.
 *
 * If the pasted text is exactly one of the sample messages (ignoring extra
 * spaces and letter case), the matching hand-written result from mock.ts is
 * shown. Any other text shows the same pre-written cautious fallback card.
 */
const squash = (t: string) => t.trim().replace(/\s+/g, " ").toLowerCase();

export function findMockResult(input: string): MessageRecord {
  const key = squash(input);
  const samples = [...messages.map((m) => m.text), ...scanPresets.map((p) => p.text)];
  const hit = samples.find((t) => squash(t) === key);
  if (!hit) return fallbackResult;
  return messages.find((m) => squash(m.text) === squash(hit)) ?? fallbackResult;
}

export function getMessageById(id: string): MessageRecord | undefined {
  return messages.find((m) => m.id === id);
}
