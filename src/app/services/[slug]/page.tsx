import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: `${service.summary} — Provided by ${siteConfig.brandName}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all services
      </Link>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <ServiceIcon name={service.iconName} className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              {siteConfig.brandName} Solution
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {service.title}
            </h1>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-slate-600">
          {service.description}
        </p>

        <div className="mt-8 grid gap-8 border-t border-slate-100 pt-8 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Key Features</h2>
            <ul className="mt-4 space-y-3">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">Ideal For</h2>
            <ul className="mt-4 space-y-2.5">
              {service.idealFor.map((target) => (
                <li
                  key={target}
                  className="rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700"
                >
                  {target}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Link
            href={`/contact?service=${encodeURIComponent(service.slug)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Request {service.shortTitle} Setup
            <ArrowRight className="h-4 w-4" />
          </Link>
          {service.slug === "broadband" && (
            <Link
              href="/plans"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Compare Broadband Plans
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
