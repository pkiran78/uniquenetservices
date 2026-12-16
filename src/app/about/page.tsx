import type { Metadata } from "next";
import Link from "next/link";
import { Award, Cpu, Users, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.brandName}, established in ${siteConfig.foundedYear}, our ISP partnership, network backbone, and technology solutions.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          About {siteConfig.brandName}
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Bridging Businesses &amp; Homes with Reliable Technology Since{" "}
          {siteConfig.foundedYear}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {siteConfig.brandName} (operating under the brand{" "}
          <strong>{siteConfig.altBrandLabel}</strong>) is an Information
          Technology and Internet Service Provider firm established in{" "}
          {siteConfig.foundedYear} in Shahada, Maharashtra. Our core objective is
          to implement modern technological ideologies and deliver dynamic,
          high-uptime solutions for both domestic and professional clients.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Award className="h-8 w-8 text-brand-500" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Authorized ISP Partner
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We operate as a technical partner and distributor for{" "}
            <strong>{siteConfig.partnership.ispPartner}</strong>, bringing
            regulated, carrier-grade broadband services to regional towns.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Cpu className="h-8 w-8 text-signal-600" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Enterprise Media Backbone
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Our core media backbone is powered by{" "}
            <strong>{siteConfig.partnership.backbone}</strong>, ensuring low
            latency, stable peering, and smooth HD/4K streaming.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Users className="h-8 w-8 text-emerald-600" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            End-to-End Local Team
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Beyond FTTH &amp; WiMAX internet, we design and maintain OTT/IPTV
            platforms, LAN/Wi-Fi networks, biometric systems, EPBX intercoms,
            and CCTV security installations.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 p-8 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">
            Looking for high-speed fiber or office IT setup?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Explore our latest unlimited plans or schedule a site survey today.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/plans"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            View Plans
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
