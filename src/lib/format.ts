import { banglaDigits } from "@/data/mock";

/** Render an integer with the Bangla digits defined in mock.ts (e.g. 147 → Bangla 147). */
export function toBanglaNumber(n: number): string {
  return String(n)
    .split("")
    .map((ch) => {
      const d = Number(ch);
      return Number.isInteger(d) && ch !== " " ? banglaDigits[d] : ch;
    })
    .join("");
}

/** Fill `{key}` placeholders in a copy template from mock.ts. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const v = values[key];
    if (v === undefined) return match;
    return typeof v === "number" ? toBanglaNumber(v) : v;
  });
}
