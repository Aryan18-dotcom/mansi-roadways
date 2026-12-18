# Mansi Roadways — Business Website

A responsive Next.js App Router website for Mansi Roadways, a family-owned industrial goods transportation business based in Aslali, Ahmedabad, established in 1989.

## Stack
- Next.js 15 + React 19 + TypeScript
- Tailwind CSS 4 via `@tailwindcss/postcss`, with a small custom design layer in `src/app/globals.css`
- Motion for React for scroll reveals and interactive fleet transitions
- Lucide SVG icons
- Next Metadata API, JSON-LD structured data, generated sitemap and robots rules

## Run locally
Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## SEO landing pages
- `/` — Ahmedabad industrial goods transportation overview
- `/locations/ahmedabad` — goods transport in Ahmedabad and enquiries from Narol / Aslali
- `/locations/ahmedabad-to-vadodara` — Ahmedabad to Vadodara / Baroda transport
- `/locations/ahmedabad-to-vapi` — Ahmedabad to Vapi goods transport
- `/locations/narol` — industrial transport enquiries from Narol, Ahmedabad

Each location page has a unique title, description and canonical URL. The homepage includes visible FAQs and matching FAQ structured data. LocalBusiness/Organization structured data, Open Graph metadata, `robots.txt`, `sitemap.xml` and `public/llms.txt` are included.

## Business configuration
Edit `src/lib/site.ts`. The primary WhatsApp contact is Dharmesh Chheda (+91 99241 29941); Aryan's contact is also configured there.

Set the real production domain and WhatsApp number in `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=919924129941
```

Do not launch with the example domain. The domain is used for canonical metadata, structured data and sitemap URLs.

## Confirmed operating model
- 12-wheel and 16-wheel trucks, stated 25-tonne capacity: enquiries for Ahmedabad–Vadodara (Baroda), Ahmedabad–Vapi and intermediate locations.
- Flatbed trucks: pan-India enquiries for suitable industrial cargo.
- Partner fleet coordination: if a suitable vehicle is unavailable in Mansi Roadways' own fleet, the business may coordinate with an independent fleet owner. Vehicle availability and commercial terms are confirmed directly.
- Industrial and commercial freight only; no household shifting.
- Fleet quantities are deliberately not published.
- The site is an enquiry website, not an instant booking marketplace or live fleet allocation platform.

## Before launch
1. Set the real domain in `.env.local` and hosting environment variables.
2. Replace the temporary SVG logo with the official brand logo when available.
3. Replace Unsplash image placeholders with properly licensed company fleet photographs where possible.
4. Verify the address, contacts, route coverage, capacity statements and legal copy.
5. Test WhatsApp enquiry links on Android, iOS and desktop.
6. Add the domain to Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`.
7. Create/verify the Google Business Profile, choose the accurate primary category, and keep address, phone, hours and service areas consistent.
8. Ask real customers for honest reviews; never fabricate ratings or testimonials.

## SEO expectations
The content targets relevant search intent, but rankings are not guaranteed. Local ranking also depends on Google Business Profile quality, real reviews, domain authority, local citations, competition, page speed and ongoing content. Do not add unverified claims such as “best”, guaranteed delivery, exact fleet availability or service areas the business cannot actually cover.
