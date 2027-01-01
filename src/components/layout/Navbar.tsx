"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, UserCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      {/* Top utility strip */}
      <div className="hidden border-b border-slate-100 bg-slate-900 text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p>Serving since {siteConfig.foundedYear}</p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-signal-400" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:text-white"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.jpeg"
            alt={siteConfig.brandName}
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 rounded-full object-cover shadow-sm"
          />
          <div>
            <span className="block text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-brand-600">
              Fiber &amp; IT Solutions
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1.5 lg:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "border-brand-600 bg-brand-500 text-white shadow-sm"
                    : "nav-pill border-slate-200 bg-slate-50 text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={siteConfig.urls.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition hover:border-brand-500 hover:text-brand-600"
          >
            <UserCheck className="h-4 w-4" />
            My Account
          </a>
          <Link
            href="/contact"
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
          >
            Get Connection
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {siteConfig.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "border-brand-600 bg-brand-500 text-white shadow-sm"
                      : "nav-pill border-slate-200 bg-slate-50 text-slate-800 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={siteConfig.urls.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800"
            >
              <UserCheck className="h-4 w-4" />
              My Account (Subscriber Login)
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get New Connection
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
