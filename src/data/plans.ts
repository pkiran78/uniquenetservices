export type ConnectionCategory = "ftth" | "wimax" | "combo";
export type TenureKey = "30" | "90" | "180" | "365";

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
  liveTv?: string;
  ottApps: string[];
  badge?: "Most Popular" | "OTT Included" | "Max Speed" | "Wireless" | "Combo";
  featured?: boolean;
  pricing: Record<TenureKey, PlanPricing>;
  note?: string;
}

export const TENURE_OPTIONS: { key: TenureKey; label: string; sublabel: string }[] = [
  { key: "30", label: "Monthly", sublabel: "30 Days" },
  { key: "90", label: "Quarterly", sublabel: "90 Days" },
  { key: "180", label: "Half-Yearly", sublabel: "180 Days" },
  { key: "365", label: "Yearly", sublabel: "365 Days" },
];

export const BROADBAND_PLANS: BroadbandPlan[] = [
  {
    slug: "ftth-30",
    name: "Fiber Starter 30",
    category: "ftth",
    speedMbps: 30,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: [],
    pricing: {
      "30": { amount: null, validityLabel: "Contact for 30 Days" },
      "90": { amount: 1350, validityLabel: "90 Days" },
      "180": { amount: 2700, validityLabel: "180 Days" },
      "365": { amount: 5200, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-40",
    name: "Fiber Basic 40",
    category: "ftth",
    speedMbps: 40,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: [],
    pricing: {
      "30": { amount: 550, validityLabel: "30 Days" },
      "90": { amount: 1650, validityLabel: "90 Days" },
      "180": { amount: 3000, validityLabel: "180 Days" },
      "365": { amount: 5800, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-50",
    name: "Fiber Home 50",
    category: "ftth",
    speedMbps: 50,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: [],
    featured: true,
    pricing: {
      "30": { amount: 650, validityLabel: "30 Days" },
      "90": { amount: 1900, validityLabel: "90 Days" },
      "180": { amount: 3600, validityLabel: "180 Days" },
      "365": { amount: 7000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-75",
    name: "Fiber Value 75",
    category: "ftth",
    speedMbps: 75,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: ["Hotstar", "10 OTT apps"],
    badge: "Most Popular",
    featured: true,
    pricing: {
      "30": { amount: 750, validityLabel: "30 Days" },
      "90": { amount: 2250, validityLabel: "90 Days" },
      "180": { amount: 4200, validityLabel: "180 Days" },
      "365": { amount: 8000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-100",
    name: "Fiber Pro 100",
    category: "ftth",
    speedMbps: 100,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: ["Hotstar", "ZEE5", "10 OTT apps"],
    badge: "Most Popular",
    featured: true,
    pricing: {
      "30": { amount: 1000, validityLabel: "30 Days" },
      "90": { amount: 3000, validityLabel: "90 Days" },
      "180": { amount: 5500, validityLabel: "180 Days" },
      "365": { amount: 10500, validityLabel: "365 Days" },
    },
  },
  {
    slug: "ftth-150",
    name: "Fiber OTT 150",
    category: "ftth",
    speedMbps: 150,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "10 OTT apps"],
    badge: "OTT Included",
    featured: true,
    pricing: {
      "30": { amount: 1250, validityLabel: "30 Days" },
      "90": { amount: 3750, validityLabel: "90 Days" },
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
    calling: "Not Available",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "10 OTT apps"],
    badge: "OTT Included",
    pricing: {
      "30": { amount: 1500, validityLabel: "30 Days" },
      "90": { amount: 4500, validityLabel: "90 Days" },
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
    calling: "Not Available",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "Amazon Prime", "10 OTT apps"],
    badge: "Max Speed",
    pricing: {
      "30": { amount: 2000, validityLabel: "30 Days" },
      "90": { amount: 6000, validityLabel: "90 Days" },
      "180": { amount: 10000, validityLabel: "180 Days" },
      "365": { amount: 20000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "wimax-40",
    name: "WiMAX Air 40",
    category: "wimax",
    speedMbps: 40,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: [],
    badge: "Wireless",
    pricing: {
      "30": { amount: 700, validityLabel: "30 Days" },
      "90": { amount: 2100, validityLabel: "90 Days" },
      "180": { amount: 4000, validityLabel: "180 Days" },
      "365": { amount: 7500, validityLabel: "365 Days" },
    },
    note: "Point-to-multipoint wireless broadband for non-fiber zones.",
  },
  {
    slug: "wimax-75",
    name: "WiMAX Air 75",
    category: "wimax",
    speedMbps: 75,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    ottApps: [],
    badge: "Wireless",
    pricing: {
      "30": { amount: 1000, validityLabel: "30 Days" },
      "90": { amount: 3000, validityLabel: "90 Days" },
      "180": { amount: 5500, validityLabel: "180 Days" },
      "365": { amount: 10000, validityLabel: "365 Days" },
    },
    note: "High-speed wireless link for shops & outer locations.",
  },
  {
    slug: "combo-25",
    name: "Combo Basic 25",
    category: "combo",
    speedMbps: 25,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: [],
    badge: "Combo",
    pricing: {
      "30": { amount: 600, validityLabel: "30 Days" },
      "90": { amount: 1800, validityLabel: "90 Days" },
      "180": { amount: 3500, validityLabel: "180 Days" },
      "365": { amount: 6800, validityLabel: "365 Days" },
    },
  },
  {
    slug: "combo-30",
    name: "Combo Starter 30",
    category: "combo",
    speedMbps: 30,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: ["Hotstar", "ZEE5", "10 OTT apps"],
    badge: "Combo",
    pricing: {
      "30": { amount: 750, validityLabel: "30 Days" },
      "90": { amount: 2250, validityLabel: "90 Days" },
      "180": { amount: 4500, validityLabel: "180 Days" },
      "365": { amount: 8500, validityLabel: "365 Days" },
    },
  },
  {
    slug: "combo-50",
    name: "Combo Plus 50",
    category: "combo",
    speedMbps: 50,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: [],
    badge: "Combo",
    pricing: {
      "30": { amount: 750, validityLabel: "30 Days" },
      "90": { amount: 2250, validityLabel: "90 Days" },
      "180": { amount: 4200, validityLabel: "180 Days" },
      "365": { amount: 8000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "combo-60",
    name: "Combo Home 60",
    category: "combo",
    speedMbps: 60,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "10 OTT apps"],
    badge: "Combo",
    pricing: {
      "30": { amount: 900, validityLabel: "30 Days" },
      "90": { amount: 2700, validityLabel: "90 Days" },
      "180": { amount: 5400, validityLabel: "180 Days" },
      "365": { amount: 10000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "combo-100",
    name: "Combo Pro 100",
    category: "combo",
    speedMbps: 100,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "10 OTT apps"],
    badge: "Combo",
    pricing: {
      "30": { amount: 1250, validityLabel: "30 Days" },
      "90": { amount: 3750, validityLabel: "90 Days" },
      "180": { amount: 7000, validityLabel: "180 Days" },
      "365": { amount: 14000, validityLabel: "365 Days" },
    },
  },
  {
    slug: "combo-150",
    name: "Combo Ultra 150",
    category: "combo",
    speedMbps: 150,
    dataPolicy: "Unlimited (FUP)",
    calling: "Not Available",
    liveTv: "350+ channels in HD & SD format",
    ottApps: ["Hotstar", "ZEE5", "SonyLIV", "Amazon Prime", "10 OTT apps"],
    badge: "Combo",
    pricing: {
      "30": { amount: 1500, validityLabel: "30 Days" },
      "90": { amount: 4500, validityLabel: "90 Days" },
      "180": { amount: 8500, validityLabel: "180 Days" },
      "365": { amount: 16000, validityLabel: "365 Days" },
    },
  },
];

export const PLAN_DISCLOSURES = [
  "All listed plan prices are inclusive of GST.",
  "All unlimited plans are governed by standard Fair Usage Policy (FUP) guidelines.",
  "One-time installation / ONT / CPE hardware charges may vary by location and feasibility.",
];
