import Link from "next/link";
import { Phone, MessageCircle, UserCheck } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function MobileBottomBar() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I am interested in a new broadband connection.`
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white shadow-lg md:hidden">
      <a
        href={siteConfig.contact.phoneHref}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
      >
        <Phone className="h-4 w-4 text-brand-500" />
        Call Us
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-x border-slate-200 py-2.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50"
      >
        <MessageCircle className="h-4 w-4 text-emerald-600" />
        WhatsApp
      </a>
      <a
        href={siteConfig.urls.portalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 bg-brand-500 py-2.5 text-xs font-semibold text-white"
      >
        <UserCheck className="h-4 w-4" />
        My Account
      </a>
      <Link href="/contact" className="sr-only">
        Contact
      </Link>
    </div>
  );
}
