"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Search, CheckCircle2, ArrowRight } from "lucide-react";
import { COVERAGE_AREAS } from "@/data/coverage";

export function CoverageChecker() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const filtered = COVERAGE_AREAS.filter(
    (area) =>
      area.name.toLowerCase().includes(normalized) ||
      area.district.toLowerCase().includes(normalized) ||
      area.state.toLowerCase().includes(normalized)
  );

  return (
    <div>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your town or district..."
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((area) => (
            <div
              key={area.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-brand-500" />
                    <h2 className="text-lg font-bold text-slate-900">
                      {area.name}
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {area.status}
                  </span>
                </div>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  Dist. {area.district}, {area.state}
                </p>
                <p className="mt-3 text-sm text-slate-600">{area.notes}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/contact?area=${encodeURIComponent(area.name)}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Request connection in {area.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            Don&apos;t see &ldquo;{query}&rdquo; listed?
          </p>
          <p className="mt-2 text-sm text-slate-600">
            We regularly expand FTTH fiber and WiMAX wireless links to nearby
            villages and industrial estates. Send us your location for a quick
            feasibility check.
          </p>
          <Link
            href={`/contact?area=${encodeURIComponent(query)}`}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Check Feasibility for {query}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
