"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, AlertCircle } from "lucide-react";
import { BROADBAND_PLANS, type TenureKey } from "@/data/plans";
import { SERVICES } from "@/data/services";
import { COVERAGE_AREAS } from "@/data/coverage";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

interface ConnectionInquiryFormProps {
  initialPlanSlug?: string;
  initialTenure?: TenureKey;
  initialService?: string;
  initialArea?: string;
}

export function ConnectionInquiryForm({
  initialPlanSlug = "",
  initialTenure = "30",
  initialService = "broadband",
  initialArea = "",
}: ConnectionInquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [connectionType, setConnectionType] = useState<"home" | "business">("home");
  const [serviceType, setServiceType] = useState(initialService);
  const [planSlug, setPlanSlug] = useState(initialPlanSlug);
  const [tenure, setTenure] = useState<TenureKey>(initialTenure);
  const [area, setArea] = useState(initialArea);
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    whatsappUrl?: string;
    fieldErrors?: Record<string, string[]>;
  }>({ type: "idle" });

  const selectedPlan = BROADBAND_PLANS.find((p) => p.slug === planSlug);
  const formatWhatsAppHref = () =>
    buildWhatsAppUrl(
      `Hello ${siteConfig.brandName}, I want a new ${connectionType} connection.\nName: ${
        name.trim() || "-"
      }\nPhone: ${phone.trim() || "-"}\nService: ${serviceType}\nPlan: ${
        selectedPlan ? `${selectedPlan.name} (${tenure} days)` : "Not selected"
      }\nArea: ${area.trim() || "-"}\nAddress: ${address.trim() || "-"}${
        message.trim() ? `\nNotes: ${message.trim()}` : ""
      }`
    );
  const whatsappHref = formatWhatsAppHref();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          connectionType,
          serviceType,
          planSlug,
          tenure,
          area,
          address,
          message,
          website,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.success) {
        setStatus({
          type: "error",
          text: payload.message || "Could not submit your inquiry.",
          fieldErrors: payload.errors,
        });
        return;
      }

      const submittedWhatsappUrl = formatWhatsAppHref();
      setStatus({
        type: "success",
        text: payload.message,
        whatsappUrl: submittedWhatsappUrl,
      });
      setName("");
      setPhone("");
      setEmail("");
      setAddress("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending request. Please call or WhatsApp us.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Request New Connection / Support
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Fill in your details and our local team will confirm feasibility and
          installation timing.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status.type === "success" && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold">{status.text}</p>
              <a
                href={status.whatsappUrl || whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-emerald-700 underline"
              >
                <MessageCircle className="h-4 w-4" />
                Also send directly on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {status.type === "error" && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <p>{status.text}</p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-sm font-medium text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {status.fieldErrors?.name?.[0] && (
            <p className="mt-1 text-xs text-rose-600">
              {status.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-sm font-medium text-slate-700"
          >
            Mobile Number *
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {status.fieldErrors?.phone?.[0] && (
            <p className="mt-1 text-xs text-rose-600">
              {status.fieldErrors.phone[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-sm font-medium text-slate-700"
          >
            Email (Optional)
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {status.fieldErrors?.email?.[0] && (
            <p className="mt-1 text-xs text-rose-600">
              {status.fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-700">
            Connection Type
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {(["home", "business"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setConnectionType(type)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold capitalize transition ${
                  connectionType === type
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="inquiry-service"
            className="block text-sm font-medium text-slate-700"
          >
            Service *
          </label>
          <select
            id="inquiry-service"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.shortTitle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-plan"
            className="block text-sm font-medium text-slate-700"
          >
            Preferred Plan
          </label>
          <select
            id="inquiry-plan"
            value={planSlug}
            onChange={(e) => setPlanSlug(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="">Help me choose</option>
            {BROADBAND_PLANS.map((plan) => (
              <option key={plan.slug} value={plan.slug}>
                {plan.name} ({plan.speedMbps} Mbps)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-tenure"
            className="block text-sm font-medium text-slate-700"
          >
            Billing Cycle
          </label>
          <select
            id="inquiry-tenure"
            value={tenure}
            onChange={(e) => setTenure(e.target.value as TenureKey)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="30">Monthly (30 Days)</option>
            <option value="90">Quarterly (90 Days)</option>
            <option value="180">Half-Yearly (180 Days)</option>
            <option value="365">Yearly (365 Days)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiry-area"
          className="block text-sm font-medium text-slate-700"
        >
          Town / Area *
        </label>
        <input
          id="inquiry-area"
          type="text"
          required
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g., Shahada, Prakasha, Lonkheda, Khetia"
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {COVERAGE_AREAS.map((loc) => (
            <button
              key={loc.name}
              type="button"
              onClick={() => setArea(loc.name)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                area.toLowerCase() === loc.name.toLowerCase()
                  ? "bg-brand-500 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>
        {status.fieldErrors?.area?.[0] && (
          <p className="mt-1 text-xs text-rose-600">
            {status.fieldErrors.area[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="inquiry-address"
          className="block text-sm font-medium text-slate-700"
        >
          Full Street / Landmark Address *
        </label>
        <input
          id="inquiry-address"
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="House/Shop no., colony, nearby landmark"
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
        {status.fieldErrors?.address?.[0] && (
          <p className="mt-1 text-xs text-rose-600">
            {status.fieldErrors.address[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="inquiry-message"
          className="block text-sm font-medium text-slate-700"
        >
          Additional Notes (Optional)
        </label>
        <textarea
          id="inquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any specific requirements (CCTV cameras, office LAN points, preferred call time)..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Submitting..." : "Submit Connection Request"}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
