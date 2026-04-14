# RIGIDERECTOR Landing Page

A conversion-optimized landing page for RIGIDERECTOR herbal health supplement, built with Next.js 14 App Router, Tailwind CSS, and TypeScript.

## Tech Stack

- **Next.js 14** - App Router with React Server Components
- **Tailwind CSS** - Utility-first styling with custom theme
- **TypeScript** - Full type safety
- **Vercel** - Deployment and hosting

## Project Structure

```
/src
  /app
    layout.tsx      - Root layout with fonts, metadata, OG tags
    page.tsx        - Main landing page
    globals.css     - Tailwind directives and custom variables
  /components
    Hero.tsx        - Headline, CTA, product image
    Benefits.tsx    - Key benefits with icons
    HowItWorks.tsx  - Product mechanism explanation
    Ingredients.tsx - Transparency section
    Testimonials.tsx - Customer reviews
    TrustBadges.tsx - Guarantee, secure checkout badges
    Pricing.tsx     - Pricing tiers and CTAs
    FAQ.tsx         - Expandable accordion
    Footer.tsx      - FDA disclaimer, links
    StickyMobileCTA.tsx - Floating mobile CTA
  /lib
    analytics.tsx   - GA4 helper hooks
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add your GA4 Measurement ID:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Sections

- Hero with CTA
- Benefits (5 key benefits)
- How It Works (3 steps)
- Ingredients (5 transparency cards)
- Testimonials (3 reviews)
- Trust Badges (4 badges)
- Pricing (3 tiers)
- FAQ (8 accordion items)
- Footer with FDA disclaimer
- Sticky Mobile CTA

## SEO & Performance

- Semantic HTML structure
- OpenGraph and Twitter card meta tags
- Image optimization ready (next/image)
- Mobile-first responsive design
- WCAG 2.1 AA accessible

## Deploy

Deploy to Vercel with zero configuration:

```bash
npm install -g vercel
vercel
```

## Notes

- Placeholder product images need to be replaced with actual product photos
- GA4 script integration hooks are in place (add `NEXT_PUBLIC_GA4_ID` to enable)
- All CTA buttons link to `#pricing` (external checkout URL to be added)
- FDA disclaimer is included in footer
