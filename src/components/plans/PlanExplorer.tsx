"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BROADBAND_PLANS,
  PLAN_DISCLOSURES,
  TENURE_OPTIONS,
  type ConnectionCategory,
  type TenureKey,
} from "@/data/plans";
import { PlanCard } from "./PlanCard";

interface PlanExplorerProps {
  featuredOnly?: boolean;
}

export function PlanExplorer({ featuredOnly = false }: PlanExplorerProps) {
  const [category, setCategory] = useState<ConnectionCategory>("ftth");
  const [tenure, setTenure] = useState<TenureKey>("30");
  const [ottOnly, setOttOnly] = useState(false);

  const visiblePlans = BROADBAND_PLANS.filter((plan) => {
    if (featuredOnly) return plan.featured;
    if (plan.category !== category) return false;
    if (ottOnly && plan.ottApps.length === 0) return false;
    return true;
  });

  return (
    <div>
      <div className="plan-toolbar flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-300 bg-gradient-to-r from-slate-100 via-slate-50 to-brand-50/60 p-4 shadow-sm sm:flex-row">
        {!featuredOnly ? (
          <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setCategory("ftth")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                category === "ftth"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Fiber (FTTH)
            </button>
            <button
              type="button"
              onClick={() => {
                setCategory("wimax");
                setOttOnly(false);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                category === "wimax"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              WiMAX (Wireless)
            </button>
            <button
              type="button"
              onClick={() => {
                setCategory("combo");
                setOttOnly(false);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                category === "combo"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Combo Plans
            </button>
          </div>
        ) : (
          <p className="text-sm font-semibold text-slate-700">
            Popular Fiber (FTTH) Plans — Select Billing Cycle:
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          {!featuredOnly && category === "ftth" && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={ottOnly}
                onChange={(e) => setOttOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500"
              />
              OTT Bundle Only
            </label>
          )}

          <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1">
            {TENURE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setTenure(opt.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  tenure === opt.key
                    ? "bg-brand-500 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {visiblePlans.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePlans.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} tenure={tenure} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Combo Plans Coming Soon
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            We are updating our bundled Combo Plans pricing. Contact our desk
            for the latest combo offers available in your area.
          </p>
          <Link
            href="/contact?service=broadband"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Contact for Combo Plans
          </Link>
        </div>
      )}

      <ul className="mt-6 space-y-1 text-xs text-slate-500">
        {PLAN_DISCLOSURES.map((note) => (
          <li key={note}>• {note}</li>
        ))}
      </ul>
    </div>
  );
}
