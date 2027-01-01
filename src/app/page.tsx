import Link from "next/link";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Tv,
  Headphones,
  MapPin,
  UserCheck,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/data/services";
import { COVERAGE_AREAS } from "@/data/coverage";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { PlanExplorer } from "@/components/plans/PlanExplorer";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { HeroCarousel } from "@/components/home/HeroCarousel";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <HeroCarousel />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-signal-400/30 bg-signal-500/10 px-3.5 py-1 text-xs font-semibold text-signal-400">
              <Zap className="h-3.5 w-3.5" />
              Trusted Local ISP &amp; IT Partner Since {siteConfig.foundedYear}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              High-Speed Fiber Broadband &amp; Digital Solutions
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Experience ultra-fast FTTH internet up to{" "}
              <strong className="text-white">300 Mbps</strong>, bundled OTT
              streaming, IPTV, office networking, and CCTV surveillance across
              Shahada and neighboring towns.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
              >
                Explore Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
              >
                New Connection
              </Link>
              <a
                href={siteConfig.urls.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-signal-400/40 bg-signal-500/10 px-5 py-3 text-sm font-semibold text-signal-400 transition hover:bg-signal-500/20"
              >
                <UserCheck className="h-4 w-4" />
                My Account
              </a>
            </div>
          </div>

          {/* Trust Strip */}
          <div className="mt-14 grid gap-4 border-t border-slate-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-800 p-2.5 text-signal-400">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Up to 300 Mbps</p>
                <p className="text-xs text-slate-400">Unlimited FTTH Fiber</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-800 p-2.5 text-signal-400">
                <Tv className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">350+ Channels &amp; OTT</p>
                <p className="text-xs text-slate-400">Hotstar, ZEE5, SonyLIV, Prime</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-800 p-2.5 text-signal-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Airtel Media Backbone</p>
                <p className="text-xs text-slate-400">Powered by Antarjal Interweb Pvt Ltd</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-slate-800 p-2.5 text-signal-400">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Local Support Team</p>
                <p className="text-xs text-slate-400">Fast field assistance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Broadband Plans */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Broadband Tariff
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Popular Fiber Broadband Plans
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Unlimited data plans built for 4K streaming, online classes, work
              from home, and business operations.
            </p>
          </div>
          <Link
            href="/plans"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            View all FTTH &amp; WiMAX plans
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          <PlanExplorer featuredOnly />
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              What We Deliver
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Complete Connectivity &amp; IT Services
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Beyond home internet—we support offices, shops, schools, and
              factories with end-to-end digital infrastructure.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-brand-500/50 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-8 text-white sm:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-signal-400">
                <MapPin className="h-4 w-4" />
                Service Footprint
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Serving Shahada &amp; Neighboring Towns
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Our fiber-optic and WiMAX wireless network covers residential
                neighborhoods, markets, and industrial zones across Maharashtra
                and Madhya Pradesh border towns.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {COVERAGE_AREAS.map((area) => (
                  <span
                    key={area.name}
                    className="rounded-full border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    {area.name}, {area.state}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/coverage"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
                >
                  Check Availability
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-signal-400" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6">
              <h3 className="text-base font-bold text-white">
                Already a Subscriber?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Sign in to your account dashboard to manage your active
                broadband session, view plan details, or contact the help desk.
              </p>
              <a
                href={siteConfig.urls.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                <UserCheck className="h-4 w-4 text-brand-600" />
                Open My Account Portal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Support &amp; Answers
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-8">
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
