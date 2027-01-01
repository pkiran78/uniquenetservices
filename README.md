# Unique Net Services — Website Specification

Project specification for rebuilding a modern ISP & IT Services website modeled after [uniquenetservices.in](https://uniquenetservices.in/), integrated with an external ISP billing/RADIUS subscriber portal (such as XceedNet).

## Specification Documents

1. **[01-brand-and-content.md](./specs/01-brand-and-content.md)** — Brand identity, company background (sourced from `uniquenetservices.in/about.php`), services catalog, FTTH/WiMAX broadband plans, coverage areas, and contact details.
2. **[02-functional-requirements.md](./specs/02-functional-requirements.md)** — Pages, user flows, interactive plan toggles, inquiry/new-connection forms, external billing portal integration, and SEO/performance requirements.
3. **[03-architecture-and-tech-stack.md](./specs/03-architecture-and-tech-stack.md)** — Recommended frontend/backend stack (Next.js + TypeScript + Tailwind CSS), project folder structure, API endpoints, environment variables, and deployment setup.
4. **[04-ui-design-and-sitemap.md](./specs/04-ui-design-and-sitemap.md)** — Sitemap, page-by-page section breakdown, visual design tokens, component inventory, and pre-launch checklist.
5. **[05-pending-client-inputs.md](./specs/05-pending-client-inputs.md)** — **Pending items checklist** (brand, contact, portal URL, SMTP, plans, and domain values needed from your friend to finalize and go live).
6. **[06-domain-transfer-backup.md](./specs/06-domain-transfer-backup.md)** — **Domain transfer, DNS & Vercel cutover log** (`uniquenetservices.in` on Domain India Free DNS + Vercel, active records, XceedNet portal config, and completed checklist).

## Current Status & Next Step

- **Live production website:** Connected on Vercel at **`https://www.uniquenetservices.in/`** (`https://uniquenetservices.in/` redirects `308` → `www`; fallback `https://uniquenetservices.vercel.app/`).
- **Domain & DNS:** **Complete.** `uniquenetservices.in` is registered with **Domain India** (expires `2027-12-27`, Transfer Lock ON, registrant updated `2026-12-28`, renewal reminder set, Hostinger refund received) on **Domain India Free DNS** (`a.ns.domainindia.net`, `b.ns.domainindia.net`), with XceedNet (`*`, `admin` → `54.254.110.113`) preserved. See **[06-domain-transfer-backup.md](./specs/06-domain-transfer-backup.md)** for full details.
- **Pending site inputs:** See **[05-pending-client-inputs.md](./specs/05-pending-client-inputs.md)** for the remaining content, portal URL, and SMTP items to finalize and redeploy.
