import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore broadband internet, OTT platforms, IPTV & Cable TV, enterprise networking, and CCTV surveillance by ${siteConfig.brandName}.`,
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          Our Services
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Internet, Entertainment &amp; IT Infrastructure
        </h1>
        <p className="mt-3 text-base text-slate-600">
          From ultra-fast residential broadband to commercial networking and
          CCTV security systems, we provide complete local support.
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-3 lg:items-center"
          >
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {service.highlights.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Service Details
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex items-center justify-center rounded-xl border border-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50"
              >
                Request Quote
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
