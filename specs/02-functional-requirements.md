# 02 — Functional Requirements

## 1. Site Pages & Routing

| Route | Purpose |
|---|---|
| `/` | Home page: Hero banner, key highlights (since 2013, fiber speeds up to 300 Mbps), featured plans preview, core services overview, coverage areas, quick connection inquiry CTA. |
| `/about` | Company story (founded 2013), partnership with Maxtech Broadband Pvt. Ltd. & Bharti Airtel backbone, mission, milestones, and why choose us. |
| `/plans` | Full interactive broadband pricing directory (FTTH & WiMAX tabs, 30/180/365-day tenure switcher, OTT/calling filters, GST/FUP disclosures, "Get This Plan" pre-fills inquiry form). |
| `/services` | Overview of all 5 service verticals (Broadband, OTT, IPTV/Cable TV, Networking, CCTV). |
| `/services/[slug]` | Dedicated detail pages for each service (`broadband`, `ott`, `iptv-cable`, `networking`, `cctv`) with deliverables, use cases (Home vs. Business), and a contextual quote/inquiry CTA. |
| `/coverage` | Interactive coverage area list (Shahada, Prakasha, Lonkheda, Khetia, Pansemal) + area search/check with fallback "Request expansion in your area" form. |
| `/contact` | New connection request & support form, clickable phone/WhatsApp links, office address, business hours, and embedded Google Map. |
| **External Link:** `My Account` | Header/footer CTA linking directly to the configured ISP billing/RADIUS portal (`NEXT_PUBLIC_PORTAL_URL`, e.g., `https://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new`) in a new tab with `rel="noopener noreferrer"`. |

---

## 2. Interactive Features & User Flows

### 2.1 Plan Explorer (`/plans` & Home Preview)
- **Connection Type Switch:** Toggle between **Fiber (FTTH)** and **WiMAX (Wireless)**.
- **Billing Tenure Switch:** Toggle between **Monthly (30 Days)**, **Half-Yearly (180 Days)**, and **Yearly (360/365 Days)**; dynamically updates displayed price and effective monthly rate.
- **Badges & Highlights:** Visually highlight "Most Popular" (75 Mbps, 100 Mbps) and "OTT Included" (150–300 Mbps) plans.
- **Plan Selection Action:** Clicking **"Book Now / Choose Plan"** navigates to `/contact?plan=<slug>&tenure=<days>` and pre-selects that plan in the inquiry form.

### 2.2 New Connection & Inquiry Form (`/contact` & Quick Modal)
- **Fields:**
  - Full Name (required)
  - Mobile Number (required, 10-digit Indian phone validation)
  - Email (optional or required)
  - Service / Plan Interest (dropdown pre-populated from data config)
  - Locality / Area / Address (required, with quick chips for covered towns)
  - Connection Type (`Home` / `Business`) & Message
- **Anti-Spam:** Hidden honeypot field + basic server-side rate limiting (optional Turnstile/reCAPTCHA toggle via env var).
- **Submission Behavior:**
  1. Client submits `POST /api/inquiries`.
  2. Server validates payload with `zod`, sends notification email (via SMTP/Resend) to the ISP support inbox, and optionally posts to a configured webhook URL (e.g., Google Sheets, Slack, or CRM).
  3. Returns instant confirmation state + a **"Send on WhatsApp"** quick-action button pre-filled with the customer's chosen plan and address.

### 2.3 External ISP Billing / RADIUS Portal Integration
- **No local credential storage:** The marketing website **never** collects or stores subscriber passwords.
- **Single Config Point:** Portal URL (`NEXT_PUBLIC_PORTAL_URL`) and optional Quick Pay URL (`NEXT_PUBLIC_QUICK_PAY_URL`) are driven by environment variables / `src/config/site.ts`.
- **Header & Mobile Menu:** Persistent **"My Account"** button and optional **"Quick Pay"** button pointing to the external XceedNet (or equivalent) portal.

---

## 3. Non-Functional Requirements

- **SEO & Local Search:** Per-page `<title>` and `<meta description>`, OpenGraph tags, `sitemap.xml`, `robots.txt`, and `LocalBusiness` JSON-LD structured data (address, phone, service area).
- **Performance:** Static generation (SSG) for all marketing pages (`/` through `/coverage`), optimized images (`next/image`), target Lighthouse Performance >= 90.
- **Accessibility:** Keyboard-navigable menus/tabs, WCAG AA color contrast, semantic HTML landmarks, labeled form inputs.
- **Mobile-First:** Sticky mobile bottom bar or drawer CTA for **Call Now**, **WhatsApp**, and **My Account** (critical for local ISP traffic).
- **Config-Driven Reusability:** All brand names, logos, contact info, plans, and portal links live in centralized config/data files so the template can easily be adapted for your friend's ISP brand.
