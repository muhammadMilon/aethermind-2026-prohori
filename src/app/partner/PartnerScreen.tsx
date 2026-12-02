"use client";

import { Calculator, FileDown, Info, Megaphone, ReceiptText, ShieldCheck } from "lucide-react";
import { partner } from "@/data/platform";
import { useAppState } from "@/components/AppState";
import { PageHeader } from "@/components/PageHeader";

/**
 * MFI / NGO dashboard — SAMPLE numbers from data/platform.ts.
 * Shows the B2B buyer's view: SDG-linked KPIs, rural coverage, audit trail
 * and the licence maths. Nothing is computed or fetched.
 */
export function PartnerScreen() {
  const app = useAppState();

  return (
    <div className="pb-8">
      <PageHeader title={partner.title} subtitle={partner.subtitle} backHref="/" backLabel="ইনবক্সে ফিরুন" />

      <div className="space-y-5 px-4 pt-5">
        <div className="flex items-center justify-between gap-2 px-1">
          <p lang="bn" className="min-w-0 font-bangla text-sm text-soft">
            {partner.org}
          </p>
          <span lang="bn" className="shrink-0 rounded-full bg-accent/20 px-2.5 py-0.5 font-bangla text-xs font-semibold text-ink">
            {partner.sampleBadge}
          </span>
        </div>

        {/* KPIs mapped to SDG targets */}
        <section className="grid grid-cols-2 gap-2.5">
          {partner.kpis.map((k) => (
            <div key={k.id} className="rounded-2xl border border-line bg-paper p-3.5">
              <p lang="bn" className="font-bangla text-xs text-soft">
                {k.label}
              </p>
              <p lang="bn" className="mt-1 font-bangla text-[22px] font-semibold leading-tight text-ink">
                {k.value}
              </p>
              {k.sub && (
                <p lang="bn" className="font-bangla text-[11px] text-soft">
                  {k.sub}
                </p>
              )}
              <span className="mt-2 inline-block rounded-full bg-brand/10 px-2 py-0.5 font-sans text-[10px] font-semibold text-brand-2">
                SDG {k.sdg}
              </span>
            </div>
          ))}
        </section>

        {/* Loss formula — makes the headline number auditable */}
        <section className="rounded-2xl border border-line bg-paper p-4">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-brand-2" aria-hidden="true" />
            <h2 lang="bn" className="font-bangla text-sm font-semibold text-ink">
              {partner.lossFormulaTitle}
            </h2>
          </div>
          <p lang="bn" className="mt-2 rounded-lg bg-paper-2 px-3 py-2 font-bangla text-[13px] text-ink">
            {partner.lossFormula}
          </p>
          <p lang="bn" className="mt-1.5 font-bangla text-xs text-soft">
            {partner.lossFormulaNote}
          </p>
        </section>

        {/* Field-officer alert: the MFI last-mile channel */}
        <section className="flex gap-3 rounded-2xl bg-accent p-4 text-ink-2">
          <Megaphone className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div lang="bn" className="font-bangla">
            <p className="text-sm font-semibold">{partner.fieldTitle}</p>
            <p className="mt-0.5 text-sm text-ink-2/85">{partner.fieldBody}</p>
          </div>
        </section>

        {/* Rural coverage */}
        <section aria-labelledby="upazila-title">
          <h2 id="upazila-title" lang="bn" className="mb-3 px-1 font-bangla text-lg font-semibold text-ink">
            {partner.upazilaTitle}
          </h2>
          <div className="overflow-hidden rounded-2xl border border-line bg-paper">
            <table lang="bn" className="w-full font-bangla text-sm">
              <thead className="bg-paper-2/70 text-xs text-soft">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold">{partner.upazilaCols.name}</th>
                  <th className="px-2 py-2 text-right font-semibold">{partner.upazilaCols.protected}</th>
                  <th className="px-4 py-2 text-right font-semibold">{partner.upazilaCols.blocked}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {partner.upazilas.map((u) => (
                  <tr key={u.name}>
                    <td className="px-4 py-2.5">
                      <span className="font-semibold text-ink">{u.name}</span>
                      <span className="ml-1.5 text-xs text-soft">{u.district}</span>
                    </td>
                    <td className="px-2 py-2.5 text-right text-ink">{u.protected}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-danger">{u.blocked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Audit trail */}
        <section aria-labelledby="audit-title">
          <div className="mb-3 flex items-baseline justify-between px-1">
            <h2 id="audit-title" lang="bn" className="font-bangla text-lg font-semibold text-ink">
              {partner.auditTitle}
            </h2>
            <p lang="bn" className="font-bangla text-xs text-soft">
              {partner.auditSub}
            </p>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {partner.audit.map((a) => (
              <li key={a.time + a.campaign} className="flex items-start gap-3 px-4 py-3">
                <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-2" aria-hidden="true" />
                <div lang="bn" className="min-w-0 flex-1 font-bangla">
                  <p className="text-sm font-semibold text-ink">{a.campaign}</p>
                  <p className="text-sm text-soft">{a.reason}</p>
                </div>
                <span lang="bn" className="shrink-0 font-bangla text-xs text-soft">
                  {a.time}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Licence maths */}
        <section className="rounded-3xl bg-gradient-to-br from-ink via-ink-2 to-ink-2 p-5 text-paper">
          <div className="flex items-center gap-2 text-soft-light">
            <ReceiptText className="h-4 w-4 text-accent" aria-hidden="true" />
            <span lang="bn" className="font-bangla text-sm">
              {partner.planTitle}
            </span>
          </div>
          <p lang="bn" className="mt-2 font-bangla text-[22px] font-semibold">
            {partner.planPrice}
          </p>
          <p lang="bn" className="mt-1 font-bangla text-sm text-paper/85">
            {partner.planTotal}
          </p>
          <p lang="bn" className="mt-3 rounded-xl bg-paper/10 px-3 py-2 font-bangla text-sm text-paper">
            {partner.planRoi}
          </p>
        </section>

        <button
          type="button"
          onClick={() => app.toast(partner.exportToast)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-paper py-3.5 font-bangla text-sm font-semibold text-ink hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <FileDown className="h-4 w-4" aria-hidden="true" />
          <span lang="bn">{partner.exportLabel}</span>
        </button>

        <p lang="bn" className="flex gap-2 px-1 font-bangla text-xs text-soft">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {partner.note}
        </p>
      </div>
    </div>
  );
}
