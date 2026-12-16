export type ConnectionCategory = "ftth" | "wimax";
export type TenureKey = "30" | "180" | "365";

export interface PlanPricing {
  amount: number | null;
  validityLabel: string;
}

export interface BroadbandPlan {
  slug: string;
  name: string;
  category: ConnectionCategory;
  speedMbps: number;
  dataPolicy: string;
  calling: string;
  ottApps: string[];
  badge?: "Most Popular" | "OTT Included" | "Max Speed" | "Wireless";
  featured?: boolean;
  pricing: Record<TenureKey, PlanPricing>;
  note?: string;
}

export const TENURE_OPTIONS: { key: TenureKey; label: string; sublabel: string }[] = [
  { key: "30", label: "Monthly", sublabel: "30 Days" },
  { key: "180", label: "Half-Yearly", sublabel: "180 Days" },
  { key: "365", label: "Yearly", sublabel: "360 / 365 Days" },
];

export const BROADBAND_PLANS: BroadbandPlan[] = [
  {
    slug: "ftth-30",
    name: "Fiber Starter 30",
    category: "ftth",
    speedMbps: 30,
    dataPolicy: "Unlimited (FUP)",
    calling: "Unlimited (₹75 add-on)",
    ottApps: [],
    pricing: {
      "30": { amount: null, validityLabel: "Contact for 30 Days" },
      "180": { amount: 2700, validityLabel: "180 Days" },
      "365": { amount: 5000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-40",
    name: "Fiber Basic 40",
    category: "ftth",
    speedMbps: 40,
    dataPolicy: "Unlimited (FUP)",
    calling: "Unlimited (₹75 add-on)",
    ottApps: [],
    pricing: {
      "30": { amount: 550, validityLabel: "30 Days" },
      "180": { amount: 3000, validityLabel: "180 Days" },
      "365": { amount: 5500, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-50",
    name: "Fiber Home 50",
    category: "ftth",
    speedMbps: 50,
    dataPolicy: "Unlimited (FUP)",
    calling: "Unlimited (₹75 add-on)",
    ottApps: [],
    featured: true,
    pricing: {
      "30": { amount: 650, validityLabel: "30 Days" },
      "180": { amount: 3500, validityLabel: "180 Days" },
      "365": { amount: 6500, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-75",
    name: "Fiber Value 75",
    category: "ftth",
    speedMbps: 75,
    dataPolicy: "Unlimited (FUP)",
    calling: "Unlimited Calling",
    ottApps: [],
    badge: "Most Popular",
    featured: true,
    pricing: {
      "30": { amount: 750, validityLabel: "30 Days" },
      "180": { amount: 4000, validityLabel: "180 Days" },
      "365": { amount: 7500, validityLabel: "360 Days" },
    },
  },
  {
    slug: "ftth-100",
    name: "Fiber Pro 100",
    category: "ftth",
    speedMbps: 100,
    dataPolicy: "Unlimited (FUP)",
    calling: "Free Unlimited Calling",
    ottApps: [],
    badge: "Most Popular",
    featured: true,
    pricing: {
      "30": { amount: 1000, validityLabel: "30 Days" },
      "180": { amount: 5500, validityLabel: "180 Days" },
      "365": { amount: 10000, validityLabel: "360 Days" },
    },
  },
  {
    slug: "ftth-150",
    name: "Fiber OTT 150",
    category: "ftth",
    speedMbps: 150,
    dataPolicy: "Unlimited (FUP)",
    calling: "Free Unlimited Calling",
    ottApps: ["Disney+ Hotstar", "Zee5", "SonyLIV"],
    badge: "OTT Included",
    featured: true,
    pricing: {
      "30": { amount: 1250, validityLabel: "30 Days" },
      "180": { amount: 6500, validityLabel: "180 Days" },
      "365": { amount: 12500, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-200",
    name: "Fiber Ultra 200",
    category: "ftth",
    speedMbps: 200,
    dataPolicy: "Unlimited (FUP)",
    calling: "Free Unlimited Calling",
    ottApps: ["Disney+ Hotstar", "Zee5", "SonyLIV"],
    badge: "OTT Included",
    pricing: {
      "30": { amount: 1500, validityLabel: "30 Days" },
      "180": { amount: 7500, validityLabel: "180 Days" },
      "365": { amount: 15000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-300",
    name: "Fiber Max 300",
    category: "ftth",
    speedMbps: 300,
    dataPolicy: "Unlimited (FUP)",
    calling: "Free Unlimited Calling",
    ottApps: ["Disney+ Hotstar", "Zee5", "SonyLIV"],
    badge: "Max Speed",
    pricing: {
      "30": { amount: 2000, validityLabel: "30 Days" },
      "180": { amount: 10000, validityLabel: "180 Days" },
      "365": { amount: 20000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "wimax-10",
    name: "WiMAX Air 10",
    category: "wimax",
    speedMbps: 10,
    dataPolicy: "Unlimited (FUP)",
    calling: "Optional Voice",
    ottApps: [],
    badge: "Wireless",
    pricing: {
      "30": { amount: null, validityLabel: "Contact for pricing" },
      "180": { amount: null, validityLabel: "Contact for pricing" },
      "365": { amount: null, validityLabel: "Contact for pricing" },
    },
    note: "Ideal for remote & non-fiber zones.",
  },
  {
    slug: "wimax-15",
    name: "WiMAX Air 15",
    category: "wimax",
    speedMbps: 15,
    dataPolicy: "Unlimited (FUP)",
    calling: "Optional Voice",
    ottApps: [],
    badge: "Wireless",
    pricing: {
      "30": { amount: 550, validityLabel: "30 Days" },
      "180": { amount: 3000, validityLabel: "180 Days" },
      "365": { amount: 5500, validityLabel: "365 Days" },
    },
    note: "Point-to-multipoint wireless broadband.",
  },
  {
    slug: "wimax-20",
    name: "WiMAX Air 20",
    category: "wimax",
    speedMbps: 20,
    dataPolicy: "Unlimited (FUP)",
    calling: "Optional Voice",
    ottApps: [],
    badge: "Wireless",
    pricing: {
      "30": { amount: null, validityLabel: "Contact for pricing" },
      "180": { amount: null, validityLabel: "Contact for pricing" },
      "365": { amount: null, validityLabel: "Contact for pricing" },
    },
    note: "High-reach wireless link for shops & outer locations.",
  },
];

export const PLAN_DISCLOSURES = [
  "Prices shown exclude applicable taxes (18% GST) unless stated otherwise.",
  "All unlimited plans are governed by standard Fair Usage Policy (FUP) guidelines.",
  "One-time installation / ONT / CPE hardware charges may vary by location and feasibility.",
];
