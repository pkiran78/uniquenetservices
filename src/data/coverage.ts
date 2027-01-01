export interface CoverageArea {
  name: string;
  district: string;
  state: string;
  technologies: ("FTTH Fiber" | "WiMAX Wireless")[];
  status: "Active" | "Expanding";
  notes: string;
}

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    name: "Shahada",
    district: "Nandurbar",
    state: "Maharashtra",
    technologies: ["FTTH Fiber", "WiMAX Wireless"],
    status: "Active",
    notes: "Primary headquarters & full FTTH fiber coverage across city wards.",
  },
  {
    name: "Prakasha",
    district: "Nandurbar",
    state: "Maharashtra",
    technologies: ["FTTH Fiber", "WiMAX Wireless"],
    status: "Active",
    notes: "High-speed residential and commercial connectivity available.",
  },
  {
    name: "Lonkheda",
    district: "Nandurbar",
    state: "Maharashtra",
    technologies: ["FTTH Fiber", "WiMAX Wireless"],
    status: "Active",
    notes: "Fiber and wireless broadband supported; site survey on request.",
  },
  {
    name: "Khetia",
    district: "Barwani",
    state: "Madhya Pradesh",
    technologies: ["FTTH Fiber", "WiMAX Wireless"],
    status: "Active",
    notes: "Cross-border town coverage for homes, shops, and offices.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How long does a new fiber broadband installation take?",
    answer:
      "Once your location feasibility is confirmed by our local team, standard home and office installations are typically completed within 24 to 48 hours.",
  },
  {
    question: "How do I renew my plan or check my account details?",
    answer:
      "Existing subscribers can click 'My Account' in the top navigation bar to sign in to the subscriber portal using their username or registered mobile number.",
  },
  {
    question: "Which plans include free OTT apps like Hotstar, ZEE5, SonyLIV, and Amazon Prime?",
    answer:
      "Bundled OTT benefits start from our 75 Mbps FTTH plan: 75 Mbps (Hotstar + 10 OTT apps), 100 Mbps (Hotstar + ZEE5 + 10 OTT apps), 150 & 200 Mbps (Hotstar + ZEE5 + SonyLIV + 10 OTT apps), and 300 Mbps (Hotstar + ZEE5 + SonyLIV + Amazon Prime + 10 OTT apps).",
  },
  {
    question: "What if fiber is not yet available on my street?",
    answer:
      "In outer or rural zones where FTTH fiber has not reached yet, we offer WiMAX wireless broadband plans (40 Mbps & 75 Mbps) subject to line-of-sight feasibility.",
  },
  {
    question: "Are GST and installation charges included in the listed plan prices?",
    answer:
      "Listed plan prices are inclusive of GST. One-time router/ONT installation charges apply as applicable depending on your location and feasibility.",
  },
];
