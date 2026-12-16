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
  {
    name: "Pansemal",
    district: "Barwani",
    state: "Madhya Pradesh",
    technologies: ["FTTH Fiber", "WiMAX Wireless"],
    status: "Active",
    notes: "Broadband internet, networking, and CCTV installation supported.",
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
    question: "Which plans include free OTT apps like Hotstar, Zee5, and SonyLIV?",
    answer:
      "Our 150 Mbps, 200 Mbps, and 300 Mbps FTTH plans include bundled OTT subscriptions (Disney+ Hotstar, Zee5, and SonyLIV) along with free unlimited voice calling.",
  },
  {
    question: "What if fiber is not yet available on my street?",
    answer:
      "In outer or rural zones where FTTH fiber has not reached yet, we offer WiMAX wireless broadband plans (10–20 Mbps) subject to line-of-sight feasibility.",
  },
  {
    question: "Are GST and installation charges included in the listed plan prices?",
    answer:
      "Listed plan rates generally exclude 18% GST and one-time router/ONT installation charges. Contact our support desk for an exact total quote for your address.",
  },
];
