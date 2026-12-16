export const siteConfig = {
  brandName: "Unique Net Services",
  shortName: "Unique Net",
  altBrandLabel: "QLOUD",
  tagline: "High-Speed Fiber Broadband & Digital Entertainment Since 2013",
  description:
    "Unique Net Services provides high-speed FTTH fiber broadband, WiMAX internet, OTT aggregation, IPTV/Cable TV, enterprise networking, and CCTV surveillance across Shahada and neighboring regions.",
  foundedYear: 2013,
  partnership: {
    ispPartner: 'Maxtech Broadband Pvt. Ltd. (Class "B" ISP, Nashik)',
    backbone: "Bharti Airtel Pvt. Ltd.",
  },
  contact: {
    phoneDisplay: "+91 95522 30332",
    phoneHref: "tel:+919552230332",
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919552230332",
    email: "uniquenet2013@gmail.com",
    address:
      "Basement, Near Press Maruti Ground, Off Tulja Bhavani Mata Mandir, Shahada, Dist. Nandurbar, Maharashtra – 425409, India",
    altLandmark: "Old Mohida Road, near Kilbil Hospital, Vrindavan Nagar",
    hours: "Mon – Sat: 9:30 AM – 8:00 PM",
  },
  urls: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://uniquenetservices.in",
    portalUrl:
      process.env.NEXT_PUBLIC_PORTAL_URL ||
      "https://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new",
    quickPayUrl: process.env.NEXT_PUBLIC_QUICK_PAY_URL || "",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Plans", href: "/plans" },
    { label: "Services", href: "/services" },
    { label: "Coverage", href: "/coverage" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
