# 05 — Pending Client Inputs & Go-Live Checklist

> **Current Deployment (Demo):** `https://uniquenetservices.vercel.app/`
> **Status:** Built and deployed with `uniquenetservices.in` demo/reference data. Check off each item below once your friend provides the final values, then update the corresponding files and Vercel environment variables.

---

## 1. Brand & Identity *(update `src/config/site.ts`, `tailwind.config.ts`, `public/images/`)*

- [ ] **Business / ISP Name** & short tagline
- [x] **Brand Logo** file (`public/images/logo.jpeg` added to `Navbar.tsx` and `Footer.tsx`, `QLOUD` removed from navbar)
- [x] **Primary Brand Color** — Corporate Green (`#15803d` / `#166534`) & Grey with White background (+ matching Dark toggle) applied `2027-01-01`
- [ ] **Founded Year** & **ISP Partner / Backbone text** *(ISP partner updated to Antarjal Interweb Pvt Ltd; confirm Bharti Airtel reference & founded year)*

---

## 2. Contact & Office Details *(update `src/config/site.ts`)*

- [ ] **Support Phone Number** (`phoneDisplay` & `phoneHref`; management number `+91 81491 95756` added `2027-01-01`)
- [ ] **WhatsApp Number** (country code + 10 digits, no `+`)
- [ ] **Support / Inquiry Email** (`email` & `INQUIRY_TO_EMAIL`)
- [ ] **Office Address**, landmark, and **Support Hours** *(address updated `2027-01-01`; confirm support hours)*
- [ ] **Social Media Links** (optional: Instagram, Facebook, X/Twitter, LinkedIn)

---

## 3. Billing Portal, Email & Domain *(update Vercel Environment Variables)*

- [ ] **Subscriber Login ("My Account") URL** (`NEXT_PUBLIC_PORTAL_URL`) — from friend's XceedNet / Anonet / ISP billing platform
- [ ] **Quick Pay URL** (`NEXT_PUBLIC_QUICK_PAY_URL`, optional)
- [x] **Custom Domain Name** (`NEXT_PUBLIC_SITE_URL` set to `https://www.uniquenetservices.in` as Config in Vercel on `2026-12-29` and redeployed)
- [x] **Domain Registrar / DNS Access** — `uniquenetservices.in` transferred to **Domain India** (expires `2027-12-27`, Transfer Lock ON, registrant updated `2026-12-28`, renewal reminder set), moved to **Domain India Free DNS** (`a.ns.domainindia.net`, `b.ns.domainindia.net`), and connected to **Vercel** (`@` → `216.198.79.1`, `www` → `5a683200d4697b23.vercel-dns-017.com`) while keeping XceedNet (`*`, `admin` → `54.254.110.113`) live; see [06-domain-transfer-backup.md](./06-domain-transfer-backup.md)
- [ ] **SMTP Credentials** (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`) — e.g., Gmail App Password or business SMTP so `POST /api/inquiries` delivers real emails
- [ ] **Optional Webhook URL** (`INQUIRY_WEBHOOK_URL`, if forwarding leads to a CRM/Google Sheet)

---

## 4. Broadband Plans & Pricing *(update `src/data/plans.ts`)*

- [x] **Connection Types Offered** (Fiber FTTH & Wireless/WiMAX updated `2027-01-01`)
- [x] **Final Plan List** (FTTH, WiMAX & Combo Plans — 30 / 90 / 180 / 365-day prices updated `2027-01-01`)
- [ ] **FUP / Data Policy**, ~~Calling perks~~ *(Not Available)*, and ~~Bundled OTT Apps~~ *(updated `2027-01-01`)* per plan
- [x] **GST & Installation Fee Disclosure** (`Including GST` / `Installation as applicable` updated across plan cards, disclosures, FAQ, and specs on `2027-01-01`)

---

## 5. Services, Coverage & FAQs *(update `src/data/services.ts` & `src/data/coverage.ts`)*

- [ ] **Active Services List** (Broadband, OTT, IPTV/Cable TV, Networking, CCTV, and **Website Building, Designing & Hosting** added `2027-01-01` — confirm final list)
- [ ] **Coverage Towns / Localities / Pincodes** (and optional customer count stats from `about.php` if desired)
- [ ] **FAQs** (installation SLA, router policy, renewal steps)

---

## 6. Post-Update Verification

- [ ] Run `npm run typecheck && npm run build` with zero errors
- [ ] Redeploy on Vercel after updating `NEXT_PUBLIC_*` and `SMTP_*` environment variables
- [ ] Test **My Account** link opens the friend's billing portal
- [ ] Submit a test lead on `/contact` and confirm email delivery + WhatsApp pre-fill
