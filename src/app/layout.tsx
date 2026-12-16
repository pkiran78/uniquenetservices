import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Fiber Broadband, OTT, IPTV, Networking & CCTV`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.brandName} | High-Speed Fiber Broadband & IT Solutions`,
    description: siteConfig.description,
    url: siteConfig.urls.siteUrl,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteConfig.urls.siteUrl,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    foundingDate: String(siteConfig.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Basement, Near Press Maruti Ground, Off Tulja Bhavani Mata Mandir",
      addressLocality: "Shahada",
      addressRegion: "Maharashtra",
      postalCode: "425409",
      addressCountry: "IN",
    },
    areaServed: ["Shahada", "Prakasha", "Lonkheda", "Khetia", "Pansemal"],
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <MobileBottomBar />
      </body>
    </html>
  );
}
