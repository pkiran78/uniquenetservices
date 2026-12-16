import type { Metadata } from "next";
import { PlanExplorer } from "@/components/plans/PlanExplorer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Broadband Plans & Pricing",
  description: `Compare unlimited FTTH fiber broadband plans (30 Mbps to 300 Mbps) and WiMAX wireless plans from ${siteConfig.brandName}.`,
};

export default function PlansPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          Transparent Pricing
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Broadband &amp; Wireless Internet Plans
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Switch between Fiber (FTTH) and WiMAX wireless connections, and compare
          30-day, 180-day, and annual validity options.
        </p>
      </div>

      <div className="mt-10">
        <PlanExplorer />
      </div>
    </div>
  );
}
