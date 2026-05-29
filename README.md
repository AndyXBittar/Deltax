# DeltaX Solutions — Next.js Website

A modern, SEO-optimized website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Converted from WordPress.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Fonts | Bebas Neue + DM Sans + JetBrains Mono |
| Deployment | Vercel (recommended) |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
# Fill in your values (see .env.example for options)
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata + JSON-LD
│   ├── page.tsx            # Homepage
│   ├── services/           # Services page
│   ├── our-way/            # Our Way page
│   ├── about-us/           # About Us page
│   ├── say-hi/             # Contact page (with form)
│   ├── career/             # Career page
│   ├── privacy-policy/     # Privacy policy
│   ├── api/contact/        # Contact form API route
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   └── robots.ts           # Auto-generated robots.txt
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with mobile menu
│   │   └── Footer.tsx      # Footer
│   ├── sections/
│   │   └── DeltaXHero.tsx  # ⭐ Signature letter-sweep animation
│   └── ui/
│       └── AnimateIn.tsx   # Scroll-triggered reveal wrapper
└── styles/
    └── globals.css         # Design tokens + global styles
```

---

## ⭐ Images — Action Required

Several images need to be added before going live. Place them in `/public/images/`:

| Path | Description | Recommended Size |
|---|---|---|
| `/public/images/og-image.jpg` | Open Graph / social share image | 1200×630px |
| `/public/images/logo.png` | Logo for JSON-LD structured data | 400×100px |
| `/public/images/team-working.jpg` | Homepage "Fast, Secure, Stylish" section | 1200×900px |
| `/public/images/about-team.jpg` | About Us page hero image | 800×1067px |
| `/public/images/services/software-dev.jpg` | Software Development service card | 1200×675px |
| `/public/images/services/ecommerce.jpg` | E-commerce service card | 1200×675px |
| `/public/images/services/cms.jpg` | CMS service card | 1200×675px |
| `/public/images/services/uiux.jpg` | UI/UX Design service card | 1200×675px |

**Free image sources:**
- [Unsplash](https://unsplash.com) — search "software development", "team working", "coding"
- [Pexels](https://pexels.com)
- Your own team photos (highly recommended for authenticity)

---

## Contact Form Setup

The contact form at `/say-hi` is wired to `/api/contact/route.ts`. Choose your email provider:

### Option A: Resend (recommended — free tier: 3,000 emails/month)
```bash
npm install resend
```
Set `RESEND_API_KEY` in `.env.local` and uncomment the Resend block in `src/app/api/contact/route.ts`.

### Option B: SendGrid
```bash
npm install @sendgrid/mail
```

### Option C: HubSpot / Salesforce
See comments in `src/app/api/contact/route.ts`.

---

## Deployment on Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project → Select your repo
3. Add environment variables from `.env.local` in Vercel's dashboard
4. Deploy — Vercel auto-detects Next.js and configures everything

```bash
# Or deploy from CLI
npm install -g vercel
vercel
```

**Domain setup:**
- In Vercel → Project Settings → Domains → Add `deltax.solutions`
- Update your DNS A record to point to Vercel's IP (shown in their dashboard)

---

## SEO Checklist

- [x] Unique `<title>` and `<meta description>` per page
- [x] Open Graph tags for social sharing
- [x] JSON-LD structured data (Organization schema)
- [x] Canonical URLs on all pages
- [x] `sitemap.xml` auto-generated at `/sitemap.xml`
- [x] `robots.txt` auto-generated at `/robots.txt`
- [x] `next/image` with descriptive `alt` text on all images
- [x] `priority` flag on above-the-fold images
- [x] Security headers (X-Frame-Options, CSP, etc.)
- [x] Semantic HTML with `aria-label` attributes
- [ ] Add Google Analytics (`NEXT_PUBLIC_GA_ID` in `.env.local`)
- [ ] Submit sitemap to Google Search Console after launch
- [ ] Add real team photos (better than stock for local SEO)

---

## Customization

### Colors
Edit `tailwind.config.js` → `theme.extend.colors.brand`

### Fonts
Edit `src/styles/globals.css` — swap the Google Fonts import and CSS variables

### Hero animation speed
Edit `src/components/sections/DeltaXHero.tsx` → adjust `delay` and `duration` values in the variants

### Adding pages
Create `src/app/your-page/page.tsx` — it's automatically routed

---

## License

© 2024 DeltaX Solutions. All rights reserved.
