export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  iconName: "Wifi" | "Clapperboard" | "Tv" | "Network" | "Cctv" | "Globe";
  summary: string;
  description: string;
  highlights: string[];
  idealFor: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "broadband",
    title: "Fiber Broadband & WiMAX Internet",
    shortTitle: "Broadband Internet",
    iconName: "Wifi",
    summary:
      "Symmetric high-speed FTTH fiber up to 300 Mbps and WiMAX wireless links for remote zones.",
    description:
      "Powered by Antarjal Interweb Pvt Ltd with Bharti Airtel's media backbone, we deliver low-latency, high-uptime broadband for homes, students, remote workers, and SMEs.",
    highlights: [
      "FTTH fiber plans from 30 Mbps up to 300 Mbps",
      "Unlimited data plans under standard FUP",
      "WiMAX wireless connectivity for areas beyond fiber reach",
      "Dedicated local technician support in Shahada & nearby towns",
    ],
    idealFor: [
      "Homes & 4K streaming",
      "Work-from-home & online classes",
      "Offices, clinics, and commercial shops",
    ],
  },
  {
    slug: "ott",
    title: "OTT Aggregator Platform",
    shortTitle: "OTT Platforms",
    iconName: "Clapperboard",
    summary:
      "Multi-device entertainment combining 350+ channels, movies, shows, and live sports in one bundle.",
    description:
      "Stream top regional, Hindi, and English content without juggling multiple subscriptions. Select high-speed broadband plans bundle popular OTT platforms directly with your internet connection.",
    highlights: [
      "Bundled OTT apps on 75+ Mbps plans (Hotstar, ZEE5, SonyLIV, Amazon Prime on 300 Mbps + 10 OTT apps)",
      "350+ live channels, movies, TV shows, and sports",
      "Watch across Smart TVs, smartphones, and tablets",
      "Single convenient billing cycle with your broadband plan",
    ],
    idealFor: [
      "Families wanting all-in-one entertainment",
      "Smart TV cord-cutters",
      "Cricket and live sports fans",
    ],
  },
  {
    slug: "iptv-cable",
    title: "IPTV & Digital Cable TV",
    shortTitle: "IPTV & Cable TV",
    iconName: "Tv",
    summary:
      "Crystal-clear digital television and IPTV streaming delivered straight over your broadband network.",
    description:
      "Modernize your television setup with reliable digital cable and IPTV integration, offering regional, news, entertainment, and kids channels without dish rain-fade interruptions.",
    highlights: [
      "Digital HD & SD channel lineups",
      "IPTV streaming delivered directly over fiber",
      "Minimal weather interference compared to traditional satellite",
      "Combined broadband + TV setup and local maintenance",
    ],
    idealFor: [
      "Households upgrading from analog cable",
      "Hotels, waiting lounges, and commercial spaces",
    ],
  },
  {
    slug: "networking",
    title: "Enterprise & Office Networking",
    shortTitle: "Networking Solutions",
    iconName: "Network",
    summary:
      "End-to-end LAN cabling, Wi-Fi hotspots, biometric attendance, and EPBX intercom systems.",
    description:
      "From small shops to multi-floor offices and educational campuses, our engineering team designs, installs, and maintains reliable wired and wireless local networks.",
    highlights: [
      "Structured LAN cabling & router/switch configuration",
      "Shared printer, NAS, and local office data sharing",
      "Wi-Fi range extenders & managed public/office hotspots",
      "Biometric attendance machine installation & network sync",
      "EPBX intercom setup for internal office extensions",
    ],
    idealFor: [
      "Corporate offices & banks",
      "Hospitals, schools, and colleges",
      "Showrooms and multi-story buildings",
    ],
  },
  {
    slug: "cctv",
    title: "CCTV Security & Surveillance",
    shortTitle: "CCTV Surveillance",
    iconName: "Cctv",
    summary:
      "Tailored indoor/outdoor CCTV camera installations with mobile remote viewing and local storage.",
    description:
      "Protect your home, retail store, warehouse, or factory with budget-friendly, high-clarity CCTV surveillance systems configured for 24/7 recording and instant smartphone monitoring.",
    highlights: [
      "HD & IP camera systems for indoor and outdoor coverage",
      "DVR/NVR local recording with configurable retention",
      "Remote live viewing on mobile via broadband connection",
      "Customized placement surveys for homes, shops, and factories",
    ],
    idealFor: [
      "Residential homes & apartment complexes",
      "Retail shops & jewelry/medical stores",
      "Warehouses, factories, and petrol pumps",
    ],
  },
  {
    slug: "web-solutions",
    title: "Website Building, Designing & Hosting",
    shortTitle: "Web Design & Hosting",
    iconName: "Globe",
    summary:
      "Custom responsive websites, modern UI design, domain setup, and reliable managed web hosting.",
    description:
      "Build a strong online presence for your business with end-to-end website design, development, domain management, SSL security, and dependable hosting backed by our local technical support team.",
    highlights: [
      "Custom mobile-friendly business & portfolio website design",
      "Modern, fast-loading website development & SEO-ready structure",
      "Reliable web hosting with HTTPS/SSL security setup",
      "Domain registration, DNS configuration & ongoing maintenance",
      "Contact forms, WhatsApp integration & Google Maps setup",
    ],
    idealFor: [
      "Local businesses, shops & showrooms",
      "Schools, clinics, and professionals",
      "Startups & growing enterprises",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
