# Battaglia & Sons Electric — Migration Session Notes

## Project Overview
Migrating `battagliasonselectric.com` from WordPress (hosted on Dreamhost) to a Next.js single-page site, deployed on Vercel.

**Repo:** `git@github.com:nick964/BattagliaSons.git`
**Stack:** Next.js 16.2.4, React 19, Tailwind CSS v4, TypeScript

---

## What Was Built

### Single-page layout with sections:
- **Header** — sticky, logo, nav links, phone CTA, mobile hamburger menu
- **Hero** — full-width image with dark overlay, headline, phone CTA button
- **About** — text + photo, stats row with count-up animation on scroll
- **Services** — 3 cards (Electrical Repair, New Installations, Electrical Upgrades)
- **Why Choose Us** — 6-item icon grid
- **Testimonials** — 3 customer reviews with star ratings
- **CTA Banner** — parallax background image with green overlay
- **Contact** — contact info + "Reach out today" email card (form removed due to spam)
- **Footer** — 3-column layout + copyright

### Key files:
- `app/page.tsx` — entire single-page UI (client component)
- `app/layout.tsx` — Lato + Lora fonts, metadata
- `app/globals.css` — Tailwind v4 + brand color tokens
- ~~`app/api/contact/route.ts`~~ — removed along with the contact form
- `app/icon.png` — favicon generated from logo using sharp
- `public/images/` — all images downloaded locally from WordPress site
- `next.config.ts` — clean (no remotePatterns needed, images are local)

### Images (all stored in `public/images/`):
- `logo.png` — company logo
- `hero.jpg` — electrician photo (used in hero + parallax CTA)
- `services-1.jpg` — electrical repair
- `services-2.png` — new installations
- `services-3.png` — electrical upgrades

---

## Brand / Design
- **Primary green:** `#54b435`
- **Dark green:** `#379237`
- **Light green bg:** `#edfbe2`
- **Dark bg (footer):** `#0f172a`
- **Fonts:** Lato (headings/UI), Lora (body serif)

---

## Contact Form (Resend)

**How it works:**
1. Form POSTs JSON to `/api/contact`
2. Route Handler sends email via Resend
3. `from` uses verified domain, `replyTo` is set to the visitor's email

**Env vars:**
| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key (from resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | Where form submissions are delivered |
| `CONTACT_FROM_EMAIL` | Sender address (e.g. `Contact Form <noreply@battagliasonselectric.com>`) |

**Domain `battagliasonselectric.com` is already verified in Resend.**

Local `.env.local` is configured and working. Same 3 vars need to be added in Vercel → Settings → Environment Variables before deploying.

---

## DNS / Deployment Status

### Current state (as of this session):
- Domain registered at **Namecheap**
- Currently pointing to **Dreamhost nameservers** (WordPress still live)
- Resend domain verification complete
- **Not yet deployed to Vercel**

### To deploy:
1. Push latest changes to GitHub (`git push`)
2. Go to vercel.com/new → import `nick964/BattagliaSons`
3. Add env vars in Vercel dashboard:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL=battagliasonselectric@gmail.com`
   - `CONTACT_FROM_EMAIL=Contact Form <noreply@battagliasonselectric.com>`
4. Deploy — confirm site looks correct on the `.vercel.app` preview URL

### To cut over DNS (do after Vercel deploy is confirmed):
1. In Namecheap → switch nameservers from Dreamhost custom DNS → **Namecheap BasicDNS**
2. In Namecheap Advanced DNS, add:
   | Type | Host | Value |
   |---|---|---|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |
   | TXT | `@` | `v=spf1 include:spf.efwd.registrar-servers.com include:amazonses.com ~all` (merge existing SPF) |
   | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:battagliasonselectric@gmail.com` |
   | TXT + CNAME | (from Resend) | Resend's DKIM records (already verified, confirm records are still in place) |
3. Add `battagliasonselectric.com` as custom domain in Vercel project settings

### Notes:
- Namecheap email forwarding (forwarding `@battagliasonselectric.com` → Gmail) uses `spf.efwd.registrar-servers.com` — keep this in the merged SPF record or forwarding will break
- DNS propagation typically under 1 hour but up to 48 hours
- WordPress site on Dreamhost will go offline once nameservers switch — confirm Vercel site looks good on preview URL first

---

## Remaining TODOs
- [x] Push latest code to GitHub
- [x] Deploy to Vercel
- [x] Add env vars in Vercel dashboard
- [x] Flip DNS in Namecheap
- [x] Add custom domain in Vercel
- [ ] Confirm contact form works in production (emails from `noreply@battagliasonselectric.com`)
- [ ] Optional: add Cloudflare Turnstile captcha if spam becomes an issue
