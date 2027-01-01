import Link from "next/link";
import { Check, Sparkles, PhoneCall, Tv } from "lucide-react";
import type { BroadbandPlan, TenureKey } from "@/data/plans";

interface PlanCardProps {
  plan: BroadbandPlan;
  tenure: TenureKey;
}

export function PlanCard({ plan, tenure }: PlanCardProps) {
  const priceInfo = plan.pricing[tenure];
  const isHighlighted = plan.badge === "Most Popular" || plan.badge === "OTT Included";

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        isHighlighted
          ? "plan-card-featured border-brand-500 bg-gradient-to-br from-brand-50 via-slate-50 to-slate-100 ring-1 ring-brand-500/25"
          : "plan-card border-slate-300 bg-gradient-to-br from-slate-100 via-slate-50 to-brand-50/60 hover:border-brand-500/60"
      }`}
    >
      {plan.badge && (
        <span
          className={`absolute -top-3 right-5 z-10 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm ring-2 ring-white dark:ring-slate-900 ${
            plan.badge === "OTT Included"
              ? "bg-signal-600"
              : plan.badge === "Max Speed"
              ? "bg-slate-900"
              : "bg-brand-600"
          }`}
        >
          <Sparkles className="h-3 w-3" />
          {plan.badge}
        </span>
      )}

      <div>
        <div
          className={`plan-header-box rounded-xl p-4 text-white shadow-sm ${
            isHighlighted
              ? "bg-gradient-to-br from-brand-700 via-brand-600 to-signal-600"
              : "bg-gradient-to-br from-slate-800 via-slate-700 to-brand-700"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold tracking-tight text-white">
              {plan.name}
            </h3>
            <span className="shrink-0 rounded-md border border-white/25 bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {plan.category}
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-4xl font-extrabold tracking-tight text-white">
              {plan.speedMbps}
            </span>
            <span className="text-sm font-bold uppercase tracking-wide text-emerald-100">
              Mbps
            </span>
          </div>
        </div>

        <div className="mt-3 border-b border-slate-300/70 pb-4 pt-1">
          {priceInfo.amount !== null ? (
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-brand-600">
                ₹{priceInfo.amount.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-medium text-slate-500">
                / {priceInfo.validityLabel}
              </span>
            </div>
          ) : (
            <div className="text-sm font-medium text-slate-600">
              {priceInfo.validityLabel}
            </div>
          )}
          <div className="mt-1.5 space-y-0.5 text-xs font-medium text-slate-500">
            <p>Including GST</p>
            <p>Installation as applicable</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              <strong>Data:</strong> {plan.dataPolicy}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
            <span>
              <strong>Voice:</strong> {plan.calling}
            </span>
          </li>
          {plan.liveTv && (
            <li className="flex items-start gap-2">
              <Tv className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Live TV:</strong> {plan.liveTv}
              </span>
            </li>
          )}
          {plan.ottApps.length > 0 && (
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-600" />
              <span>
                <strong>OTT Apps:</strong> {plan.ottApps.join(" + ")}
              </span>
            </li>
          )}
          {plan.note && (
            <li className="text-xs text-slate-500">{plan.note}</li>
          )}
        </ul>
      </div>

      <div className="mt-6">
        <Link
          href={`/contact?plan=${encodeURIComponent(plan.slug)}&tenure=${tenure}`}
          className={`flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            isHighlighted
              ? "bg-brand-500 text-white hover:bg-brand-600"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }`}
        >
          Get This Plan
        </Link>
      </div>
    </div>
  );
}
