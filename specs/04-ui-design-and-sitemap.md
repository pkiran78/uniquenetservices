# 04 — UI Design, Sitemap & Verification Checklist

## 1. Visual Design System

### Aesthetic Direction
Clean, trustworthy regional telecom / fiber-broadband aesthetic: crisp light surfaces paired with deep slate headers and vibrant fiber-blue/cyan accents.

### Color Palette `[Configurable]`
| Token | Hex | Usage |
|---|---|---|
| **Primary (Fiber Blue)** | `#0066FF` / `#007BFF` | Primary CTAs ("Check Plans", "Get Connection"), active tabs, badges |
| **Accent (Cyan Signal)** | `#06B6D4` | Speed callouts, gradient highlights, fiber icons |
| **Dark Surface (Slate)** | `#0F172A` | Hero backdrop, footer, high-contrast feature bands |
| **Light Background** | `#F8FAFC` | Page canvas |
| **Card Surface** | `#FFFFFF` | Plan cards, service cards, forms |
| **Text Primary / Muted** | `#0F172A` / `#475569` | Headings and body copy |

### Typography
- **Headings:** `Plus Jakarta Sans` or `Inter` (bold, clean geometric feel for speeds like `300 Mbps`).
- **Body:** `Inter` / system UI font stack for high legibility on mobile screens.

---

## 2. Sitemap & Navigation

### Header Navigation
- **Logo:** Brand logo + name (links to `/`)
- **Primary Links:** `Home` | `Plans` | `Services` | `Coverage` | `About` | `Contact`
- **Action Buttons:**
  - `Get Connection` (primary button -> `/contact`)
  - `My Account` (outlined button -> external `NEXT_PUBLIC_PORTAL_URL`)

### Footer Layout
- **Column 1:** Brand summary (since 2013), Antarjal Interweb Pvt Ltd / Airtel backbone note.
- **Column 2:** Quick Links (Home, Plans, Coverage, About, Contact, My Account).
- **Column 3:** Services (Fiber Broadband, OTT Aggregator, IPTV & Cable TV, Networking, CCTV).
- **Column 4:** Office Address, Phone (`+91 95522 30332`), Email (`uniquenet2013@gmail.com`).

---

## 3. Home Page Wireframe Sections

1. **Hero Section:**
   - Headline: *"High-Speed Fiber Broadband & Digital Entertainment Since 2013"*
   - Subheadline: Speeds up to **300 Mbps**, unlimited data, bundled OTT apps, and reliable local support in Shahada & nearby areas.
   - Dual CTAs: **Explore Plans** (`/plans`) + **New Connection** (`/contact`) + secondary link **Subscriber Login** (`My Account`).
   - Trust Strip: `10+ Years Experience` • `Up to 300 Mbps FTTH` • `350+ OTT/TV Channels` • `Local Support`.
2. **Featured Plans Section:**
   - Tenure switcher (`30 Days` / `90 Days` / `180 Days` / `365 Days`) + top 3–4 highlighted FTTH plans (e.g., 50, 75, 100, 150 Mbps) + link to **"View All FTTH & WiMAX Plans"**.
3. **Services Grid (5 Cards):**
   - Fiber Broadband & WiMAX, OTT Platform, IPTV & Cable TV, Enterprise Networking, CCTV Surveillance — each linking to `/services/[slug]`.
4. **Coverage & Backbone Banner:**
   - Highlighted towns (Shahada, Prakasha, Lonkheda, Khetia) + CTA to check/request availability.
5. **FAQ Accordion & Final CTA Strip:**
   - Common questions (installation time, router/ONUs, FUP, GST, how to renew via My Account) + WhatsApp / Call / Form CTA.

---

## 4. Pre-Launch Verification Checklist

- [ ] Brand name, logo, phone, email, and address verified for target ISP (original or friend's brand).
- [ ] `NEXT_PUBLIC_PORTAL_URL` opens the correct subscriber login page in a new tab.
- [x] All FTTH & WiMAX plan speeds, tenures, prices, and GST/FUP notes verified.
- [ ] `POST /api/inquiries` delivers email notifications and handles validation/spam properly.
- [ ] WhatsApp fallback button opens `https://wa.me/<number>` with pre-filled inquiry text.
- [ ] Responsive layout verified at mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- [ ] SEO metadata, `sitemap.xml`, and `robots.txt` verified.
