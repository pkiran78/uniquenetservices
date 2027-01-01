import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, UserCheck, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { TenureKey } from "@/data/plans";
import { ConnectionInquiryForm } from "@/components/forms/ConnectionInquiryForm";

export const metadata: Metadata = {
  title: "Contact & New Connection",
  description: `Contact ${siteConfig.brandName} in Shahada for new fiber broadband, OTT, IPTV, networking, or CCTV installations.`,
};

function firstParam(
  value: string | string[] | undefined,
  fallback = ""
): string {
  if (Array.isArray(value)) return value[0] || fallback;
  return value || fallback;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const planParam = firstParam(resolved.plan);
  const rawTenure = firstParam(resolved.tenure, "30");
  const tenureParam: TenureKey =
    rawTenure === "90" || rawTenure === "180" || rawTenure === "365"
      ? rawTenure
      : "30";
  const serviceParam = firstParam(resolved.service, "broadband");
  const areaParam = firstParam(resolved.area);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          Get Connected
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Contact Us &amp; New Connection Desk
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Need a new broadband connection, office networking quote, or CCTV
          survey? Reach out online or visit our Shahada office.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ConnectionInquiryForm
            initialPlanSlug={planParam}
            initialTenure={tenureParam}
            initialService={serviceParam}
            initialArea={areaParam}
          />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Office Details</h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-slate-900">Address</p>
                  <p className="mt-0.5">{siteConfig.contact.address}</p>
                  {siteConfig.contact.altLandmark && (
                    <p className="mt-1 text-xs text-slate-500">
                      Landmark: {siteConfig.contact.altLandmark}
                    </p>
                  )}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-slate-900">Phone / WhatsApp</p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="mt-0.5 block font-medium text-brand-600 hover:underline"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Management Queries
                  </p>
                  <a
                    href={siteConfig.contact.managementPhoneHref}
                    className="mt-0.5 block font-medium text-brand-600 hover:underline"
                  >
                    {siteConfig.contact.managementPhoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-0.5 block font-medium text-brand-600 hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-slate-900">Support Hours</p>
                  <p className="mt-0.5">{siteConfig.contact.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 text-white">
            <div className="flex items-center gap-2 text-signal-400">
              <UserCheck className="h-5 w-5" />
              <h2 className="text-base font-bold text-white">
                Existing Subscriber?
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Log in to the subscriber portal to manage your connection, renew
              your plan, or raise a help desk ticket.
            </p>
            <a
              href={siteConfig.urls.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Open My Account Portal
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
