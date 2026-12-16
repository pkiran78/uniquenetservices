import type { Metadata } from "next";
import { CoverageChecker } from "@/components/coverage/CoverageChecker";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Coverage Areas",
  description: `Check FTTH fiber and WiMAX wireless broadband availability from ${siteConfig.brandName} across Shahada, Prakasha, Lonkheda, Khetia, and Pansemal.`,
};

export default function CoveragePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          Network Coverage
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Where We Operate
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Search your town below to verify FTTH fiber or WiMAX wireless
          availability and request an installation survey.
        </p>
      </div>

      <div className="mt-8">
        <CoverageChecker />
      </div>
    </div>
  );
}
