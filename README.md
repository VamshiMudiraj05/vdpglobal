# VDP Global Logistics — Custom Next.js Website

Custom-coded Next.js (App Router, TypeScript, Tailwind CSS) redevelopment of [VDP Global Logistics](https://vdpgloballogistics.in/), migrating away from WordPress and Elementor while preserving all existing content, URLs, and business functionality.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 with centralized design tokens (`src/app/globals.css`)
- **Typography**: `PP Neue Montreal` & `IBM Plex Mono` loaded via `next/font/local`
- **Motion & Icons**: `framer-motion` (with `prefers-reduced-motion` support) + `lucide-react`
- **Email / Newsletter API**: Next.js API Routes + `resend`

## Project Structure

- `src/data/site-content.ts` — Centralized business contact details, services, shipment categories, and process steps
- `src/app/` — App Router pages (`/`, `/about`, `/services`, `/why-us`, `/contact`, `/privacy-policy`), `sitemap.ts`, `robots.ts`, and `api/` routes
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `PillButton`, `Reveal`, `InternationalNetworkViz`, `EnquiryForm`, `NewsletterForm`, `FloatingWhatsApp`)
- `public/images/` — VDP logo and editorial logistics imagery

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables by copying `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in:
   - `RESEND_API_KEY`: Your Resend API key for `/api/enquiry` and `/api/newsletter`
   - `RESEND_FROM_EMAIL`: Verified sender address in Resend
   - `CONTACT_RECIPIENT_EMAIL`: Defaults to `v.durgaprasad0108@gmail.com`
   - `RESEND_AUDIENCE_ID`: Optional Resend Audience ID for newsletter subscriptions
   - `NEXT_PUBLIC_SITE_URL`: Canonical production URL (e.g. `https://vdpgloballogistics.in`)

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Run production build & lint checks:
   ```bash
   npm run lint
   npm run build
   ```

## WordPress Migration & SEO Notes

- Existing URL paths (`/`, `/about`, `/services`, `/why-us`, `/contact`) are preserved 1:1 (Next.js handles trailing slash normalization automatically).
- `LocalBusiness` JSON-LD structured data, Open Graph metadata, `sitemap.xml`, and `robots.txt` are included out of the box.
- **Deployment**: Ready for Vercel (`vercel --prod` or Git integration). Add the environment variables from `.env.example` in the Vercel Project Settings before deploying.
