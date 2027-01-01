"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HERO_SLIDES = [
  {
    src: "/images/hero/isp-fiber.jpg",
    alt: "High-speed fiber optic broadband cables",
    label: "Fiber ISP",
  },
  {
    src: "/images/hero/ott-entertainment.jpg",
    alt: "Modern living room OTT streaming and IPTV entertainment",
    label: "OTT & IPTV",
  },
  {
    src: "/images/hero/cctv-security.jpg",
    alt: "Modern CCTV surveillance cameras overlooking cityscape",
    label: "CCTV Security",
  },
  {
    src: "/images/hero/networking-it.jpg",
    alt: "Structured enterprise LAN cabling and Wi-Fi networking",
    label: "Networking",
  },
] as const;

const SLIDE_INTERVAL_MS = 5000;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {/* Rolling HD background slides */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center transition-transform duration-[5500ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Dark charcoal + subtle corporate-green scrim for crisp text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(9, 14, 18, 0.90) 0%, rgba(12, 22, 20, 0.78) 52%, rgba(9, 14, 18, 0.56) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 12% 22%, rgba(21, 128, 61, 0.28), transparent 46%)",
          }}
        />
      </div>

      {/* Subtle clickable slide label indicators */}
      <div
        className="absolute bottom-4 right-4 z-20 hidden items-center gap-1.5 sm:flex lg:bottom-6 lg:right-8"
        aria-label="Hero showcase slides"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.label} background`}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition ${
                isActive
                  ? "border-signal-400/70 bg-brand-500/85 text-white shadow-sm"
                  : "border-white/20 bg-slate-900/55 text-slate-300 hover:border-white/40 hover:text-white"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition ${
                  isActive ? "bg-signal-400" : "bg-slate-400"
                }`}
              />
              {slide.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
