# 06 — Domain Transfer & DNS Backup (`uniquenetservices.in`)

> **Captured on:** `2026-12-21` (UTC) | **Last status update:** `2026-12-28` (UTC)
> **Purpose:** Reference backup of public RDAP registration data, completed transfer record, and discovered DNS records for `uniquenetservices.in` (transferred from **NP Solutions** / Tucows to **Domain India**).
> **Note:** Do **not** store the EPP/Authorization code, personal legal names, or personal email addresses in this repository.

---

## 0. Current Transfer & Go-Live Status (`2026-12-29T12:43Z`)

- **Transfer Outcome:** **Completed** on **`2026-12-27T06:05:05.181Z`** (`11:35 AM IST`)
- **Current Registrar & DNS:** **Domain Registration India Pvt Ltd** (`Domain India`, IANA ID `810005`, `INV-2026-032692`, Rs 678.50) using **Domain India Free DNS** (`a.ns.domainindia.net`, `b.ns.domainindia.net`)
- **Hostinger Attempt Refund:** **Received** (earlier `.in` transfer was blocked in Hostinger's system)
- **New Expiration Date:** **`2027-12-27T16:00:55.322Z`** (extended by 1 full year; manual renewal reminder set)
- **Registrant Update:** Updated on **`2026-12-28T12:15:17.000Z`** (`NP Solutions` removed from NIXI RDAP; all four contacts redacted for privacy)
- **Registry Status:** `client transfer prohibited` *(Transfer Lock verified live on `2026-12-28T13:02:27Z`)*, `transfer period` *(normal 5-day post-transfer status — clears automatically)*
- **Vercel Custom Domain Cutover:** **Live** on **`2026-12-29`** — `https://uniquenetservices.in/` (`308`) → `https://www.uniquenetservices.in/` (`200 OK`, SSL active, Mumbai `bom1`); `NEXT_PUBLIC_SITE_URL` set to `https://www.uniquenetservices.in` (Config) and redeployed *(some resolvers may take a few hours to flush cached `www`/apex records)*
- **XceedNet Subscriber Portal:** **Intact & Live** — `http://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new` (`HTTP 200 OK`, served via `54.254.110.113`)

---

## 1. Registration / RDAP Snapshot

Source: NIXI `.in` RDAP (`https://rdap.nixiregistry.in/rdap/domain/uniquenetservices.in`) & Tucows OpenSRS RDAP (`https://opensrs.rdap.tucows.com/domain/uniquenetservices.in`).

| Field | Value |
|---|---|
| **Domain** | `uniquenetservices.in` |
| **Domain Handle (NIXI)** | `D92815D49B5E8463693AAA7E98A76F8B4-IN` |
| **Registrar** | Domain Registration India Pvt Ltd (`Domain India`, IANA ID `810005`) |
| **Registrar Abuse Contact** | `info@domainindia.com` / `support@domainindia.com` |
| **Registrant Organization** | Updated & redacted for privacy (`NP Solutions` removed on `2026-12-28`) |
| **Status** | `client transfer prohibited`, `transfer period` (locked & transferred on `2026-12-27`) |
| **DNSSEC** | Disabled (`delegationSigned: false`) |
| **Registered** | `2020-12-27T16:00:55.322Z` |
| **Transferred** | `2026-12-27T06:05:05.181Z` |
| **Expires** | `2027-12-27T16:00:55.322Z` |
| **Last Changed (NIXI Registry)** | `2026-12-28T13:02:27.329Z` *(transfer lock enabled)* |

### Nameservers (Current — Switched `2026-12-29T12:12:52Z`)
- **Active nameservers (NIXI RDAP & DNS):**
  - `a.ns.domainindia.net`
  - `b.ns.domainindia.net`
- *(Previous nameservers before cutover: `ns1.npitsolutions.in`, `ns2.npitsolutions.in`, `ns67.ownmyserver.com`, `ns68.ownmyserver.com` / `ns18.hostcloudstore.com`, `ns19.hostcloudstore.com`)*

---

## 2. Discovered DNS Records (Partial — Public Queries Only)

> **Important:** Public DNS does not allow enumerating the full zone file. Records below are the ones verified via targeted lookups; custom/hidden subdomains, verification `TXT` records, or `SRV` records will only appear in NP Solutions' full zone export (e.g., cPanel → Zone Editor).

| Type | Host / Name | TTL | Value | Notes |
|---|---|---|---|---|
| `A` | `@` (`uniquenetservices.in`) | `3370` | `148.113.27.69` | Current website & server (HTTP `200` on `2026-12-21`) |
| `CNAME` | `www` | `14400` | `uniquenetservices.in.` | Current `www` alias |
| `MX` | `@` | `14400` | `0 uniquenetservices.in.` | Mail routed to root `@` host (`148.113.27.69`) |
| `CNAME` | `mail` | `14400` | `uniquenetservices.in.` | Resolves to `148.113.27.69` via `@` |
| `A` | `webmail` | `14400` | `148.113.27.69` | Legacy webmail |
| `A` | `cpanel` | `14400` | `148.113.27.69` | Legacy cPanel |
| `A` | `*` (wildcard — verified via random subdomain) | `14400` | `54.254.110.113` | **REQUIRED for XceedNet subscriber portal** — live login URL found on site: `http://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new` (HTTP `200`, `_xceednet-com_session`). Keep as **DNS-Only (grey cloud)** if using Cloudflare. |
| `TXT` | `@` (SPF) | `14400` | `v=spf1 +a +mx +ip4:148.113.1.72 +ip4:148.113.27.69 +ip4:103.117.212.59 +ip4:103.117.212.74 +ip4:103.117.212.67 +ip4:103.117.212.73 +ip4:103.117.212.71 +ip4:103.117.212.45 ~all` | Sender Policy Framework |
| `TXT` | `default._domainkey` (DKIM) | `14400` | `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs64NKOkUaTyOaoVh/X17jQWhEizcVSJhvc0cvD8/cFEZaZxRPiMhzsbce6GbksSxe4s16Cd2caRGtyYwxe/FJiBQlcBKhjLHzGbeDTGQ3nG4mEFfKHBlD8r4b5KDrmDIO56RI09G9kcwvym+h6/7aD4ihGE9MZPXHUDJ3PNpYY7oQ502L3hZYErFoqZUHecTqMmpqaok7xi7/r8bTdvhSG0KrnPjx+bPqF7Le8O0wGEwl7AtQZcyaOKCR0lOJ8jP3cKAJ908tTkP8lv/hd2K998uWojdAOfypskBuxHPM+1rfPzLDnOhwrxCtfw0akE9wEI/KHGg45Eu99vFECEe4wIDAQAB;` | cPanel DKIM public key |
| `TXT` | `_dmarc` | — | *(none found)* | No DMARC record configured |

---

## 3. Active DNS Records (Domain India Free DNS — Switched `2026-12-29`)

> **Email decision (`2026-12-29`):** No active dependency on `@uniquenetservices.in` email; legacy mail/panel records were left as imported (safe to delete anytime later if desired).
> **Portal requirement (`2026-12-29`):** Keep `A` **`*`** and **`admin`** → `54.254.110.113` per official XceedNet instructions so `http://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new` and branch/admin portals stay online.

| # | Type | Name / Host | Value | TTL | Purpose |
|---|---|---|---|---|---|
| 1 | `A` | `*` | `54.254.110.113` | `3600` | **XceedNet subscriber portal** (per official XceedNet guide) |
| 2 | `A` | `admin` | `54.254.110.113` | `3600` | **XceedNet admin portal** (per official XceedNet guide) |
| 3 | `A` | `@` | `216.198.79.1` | `3600` | **Vercel apex** (`308` → `www.uniquenetservices.in`) |
| 4 | `CNAME` | `www` | `5a683200d4697b23.vercel-dns-017.com.` | `3600` | **Vercel production site** |
| 5 | `A` | `app` | `54.254.110.113` | `3600` | Redundant (covered by `*`, safe to remove later) |
| 6 | `CNAME` | `mail` | `uniquenetservices.in.` | `3600` | Legacy (unused) |
| 7 | `A` | `webmail`, `autodiscover`, `ftp`, `cpanel` | `148.113.27.69` | `3600` | Legacy (unused) |
| 8 | `MX` | `@` | `uniquenetservices.in.` (Priority `0`) | `3600` | Legacy (unused) |
| 9 | `TXT` | `@` | `v=spf1 +a +mx +ip4:148.113.1.72 +ip4:148.113.27.69 +ip4:103.117.212.59 +ip4:103.117.212.74 +ip4:103.117.212.67 +ip4:103.117.212.73 +ip4:103.117.212.71 +ip4:103.117.212.45 ~all` | `3600` | Legacy SPF (unused) |
| 10 | `TXT` | `default._domainkey` | `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs64NKOkUaTyOaoVh/X17jQWhEizcVSJhvc0cvD8/cFEZaZxRPiMhzsbce6GbksSxe4s16Cd2caRGtyYwxe/FJiBQlcBKhjLHzGbeDTGQ3nG4mEFfKHBlD8r4b5KDrmDIO56RI09G9kcwvym+h6/7aD4ihGE9MZPXHUDJ3PNpYY7oQ502L3hZYErFoqZUHecTqMmpqaok7xi7/r8bTdvhSG0KrnPjx+bPqF7Le8O0wGEwl7AtQZcyaOKCR0lOJ8jP3cKAJ908tTkP8lv/hd2K998uWojdAOfypskBuxHPM+1rfPzLDnOhwrxCtfw0akE9wEI/KHGg45Eu99vFECEe4wIDAQAB;` | `3600` | Legacy DKIM (unused) |
| 11 | `NS` | `@` | `a.ns.domainindia.net.`, `b.ns.domainindia.net.` | `3600` | Domain India authoritative DNS |

---

## 4. Target Deployment & Portal Links

- **Live production site:** `https://www.uniquenetservices.in/` (`https://uniquenetservices.in/` redirects `308` → `www`)
- **Vercel fallback URL:** `https://uniquenetservices.vercel.app/`
- **Live subscriber portal (XceedNet):** `http://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new` (HTTP `200` on `2026-12-29`; origin HTTPS cert is expired, so keep HTTP link)
- **Remaining site inputs:** See [05-pending-client-inputs.md](./05-pending-client-inputs.md).

---

## 5. Post-Transfer & Cutover Checklist (Domain India → Vercel)

- [x] Initiate transfer on **Domain India** (`INV-2026-032692`, Rs 678.50) keeping existing nameservers
- [x] Verify NIXI RDAP updated to **`pending transfer`** (`2026-12-22T06:04:37Z`)
- [x] Confirm Tucows sent outgoing transfer notification email (`2026-12-22T06:31:50Z`, auto-approved `2026-12-27`)
- [x] Receive Hostinger refund for the blocked `.in` transfer attempt
- [x] Verify NIXI RDAP shows **Domain India** (`810005`) and expiry extended to **`2027-12-27`** (`2026-12-27T06:05:05Z`)
- [x] Update Registrant/Admin/Tech/Billing details in Domain India (`NP Solutions` cleared on NIXI RDAP `2026-12-28T12:15:17Z`; all contacts redacted for privacy)
- [x] Enable **Transfer Lock** in Domain India (`client transfer prohibited` verified live on `2026-12-28T13:02:27Z`) and set yearly renewal reminder (~Nov 2027)
- [x] Identify live billing portal (`http://uniquenetshahada.uniquenetservices.in/subscriber/sessions/new`) and confirm no active dependency on legacy mail records
- [x] Switch to **Domain India Free DNS** (`a.ns.domainindia.net`, `b.ns.domainindia.net`) with XceedNet (`*`, `admin` → `54.254.110.113`)
- [x] Add `uniquenetservices.in` & `www.uniquenetservices.in` in Vercel, update `@` (`216.198.79.1`) and `www` (`5a683200d4697b23.vercel-dns-017.com`), verify HTTPS + `308` redirect
- [x] Set `NEXT_PUBLIC_SITE_URL=https://www.uniquenetservices.in` (`Config`) in Vercel and redeploy
- [ ] Confirm full global DNS propagation and test `/contact` + portal link from browser once remaining content items in [05-pending-client-inputs.md](./05-pending-client-inputs.md) are updated
