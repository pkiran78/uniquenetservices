# 03 — Architecture & Tech Stack Specification

## 1. Recommended Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | **Next.js (App Router)** + **TypeScript** | Fast static/hybrid rendering, strong local SEO, built-in API route handlers, type-safe plan/service data. |
| **Styling & UI** | **Tailwind CSS** + **Lucide React** | Rapid responsive styling, consistent design tokens, lightweight crisp icons. |
| **Validation** | **Zod** | Shared TypeScript schema validation for inquiry form client + API route. |
| **Email / Lead Delivery** | **Nodemailer (SMTP)** or **Resend** | Zero-database lead delivery straight to the ISP's email/ticketing inbox. |
| **External Portal** | **XceedNet / Existing ISP Billing URL** | Clean separation of concerns: marketing + lead capture in Next.js; subscriber login, usage, and payments in the ISP's RADIUS/billing platform. |
| **Database (Optional)** | *None required initially* (optional PostgreSQL/SQLite later if storing inquiries locally) | Keeps hosting simple, cheap, and maintenance-free. |

---

## 2. Proposed Project Directory Structure

```text
uniquenetservices/
├── specs/                          # Project specification documents
├── public/
│   ├── images/                     # Brand logo, hero visuals, service illustrations
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, metadata, Navbar, Footer, mobile CTA bar
│   │   ├── page.tsx                # Home page
│   │   ├── about/page.tsx          # About Us page
│   │   ├── plans/page.tsx          # Interactive FTTH & WiMAX Plans page
│   │   ├── services/
│   │   │   ├── page.tsx            # All services overview
│   │   │   └── [slug]/page.tsx     # Individual service detail page
│   │   ├── coverage/page.tsx       # Service coverage areas & feasibility check
│   │   ├── contact/page.tsx        # Contact & New Connection Request page
│   │   ├── api/
│   │   │   └── inquiries/route.ts  # POST handler for inquiry/new-connection emails
│   │   └── sitemap.ts              # Auto-generated sitemap.xml
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, MobileBottomBar
│   │   ├── home/                   # Hero, StatsStrip, WhyChooseUs, Testimonials/FAQ
│   │   ├── plans/                  # PlanExplorer, PlanCard, TenureToggle
│   │   ├── services/               # ServiceCard, ServiceDetailLayout
│   │   └── forms/                  # ConnectionInquiryForm
│   ├── config/
│   │   └── site.ts                 # Brand name, contact info, portal URL, social links
│   ├── data/
│   │   ├── plans.ts                # Typed FTTH & WiMAX plan catalog
│   │   ├── services.ts             # Typed service verticals & features
│   │   └── coverage.ts             # Covered towns/areas & FAQs
│   └── lib/
│       ├── validation.ts           # Zod schemas for inquiry form
│       └── mailer.ts               # Email / webhook dispatcher
├── .env.example                    # Template for required environment variables
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 3. API Specification (`POST /api/inquiries`)

### Request Body (JSON)
```json
{
  "name": "Rahul Patil",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "connectionType": "home",
  "planSlug": "ftth-100",
  "tenure": "30",
  "area": "Shahada",
  "address": "Near Bus Stand, Shahada",
  "message": "Need new fiber connection",
  "website": ""
}
```
*(Note: `website` is a hidden honeypot field; non-empty values are silently rejected as spam.)*

### Responses
- `200 OK`: `{ "success": true, "message": "Inquiry submitted successfully." }`
- `400 Bad Request`: `{ "success": false, "errors": { ... } }` (Zod validation errors)
- `429 Too Many Requests`: Rate limit exceeded for IP
- `500 Internal Server Error`: Mailer failure (UI still offers fallback **Call** / **WhatsApp** buttons so leads are never lost)

---

## 4. Environment Variables (`.env.example`)

```env
# Public Site & Portal Links
NEXT_PUBLIC_SITE_URL=https://uniquenetservices.in
NEXT_PUBLIC_PORTAL_URL=https://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new
NEXT_PUBLIC_QUICK_PAY_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=919552230332

# Inquiry Email Delivery (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
INQUIRY_TO_EMAIL=uniquenet2013@gmail.com

# Optional CRM / Webhook Integration
INQUIRY_WEBHOOK_URL=
```

---

## 5. Hosting & Deployment Options

1. **Managed Static/Serverless (Recommended):** **Vercel** (zero-config Next.js deployment, automatic HTTPS, custom domain DNS).
2. **Self-Hosted VPS (Ubuntu + Nginx):** Node.js 20+ with `pm2` behind `nginx` reverse proxy (mirrors the existing Nginx setup on Ubuntu).
