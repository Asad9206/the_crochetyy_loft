# The Crochetyy Loft — Official Website

A responsive, static-first React + Vite + TypeScript + Tailwind CSS showcase website for **The Crochetyy Loft**, a handmade crochet brand founded by Iqra (Est. 2023, Kolkata · Pan India Delivery).

## Quick Start

```bash
npm install
npm run dev
```

## Build for Production (Vercel-ready)

```bash
npm run build
npm run preview
```

Deploy straight to Vercel with the included `vercel.json` (build command: `npm run build`, output directory: `dist`).

## Easy Content Updates

- **Brand links, WhatsApp number, founder story, and achievements:** [src/data/siteConfig.ts](src/data/siteConfig.ts)
  - To switch every order & custom enquiry button to direct WhatsApp chat, enter the official digits-only number (with country code, e.g. `"91XXXXXXXXXX"`) in `whatsappNumber`. Until filled, clicking opens a clean enquiry dialog with a ready-to-send message, copy button, and direct Instagram DM link (`@the_crochetyy_loft`).
- **Products & real prices (37 items across 6 categories):** [src/data/products.ts](src/data/products.ts)
- **Categories:** [src/data/categories.ts](src/data/categories.ts)
- **Genuine customer reviews (verbatim from Instagram DMs):** [src/data/testimonials.ts](src/data/testimonials.ts)
- **Re-optimize assets after adding new photos:** `npm run optimize-assets` (uses `sharp` to convert products and hero animation frames to lightweight WebP while preserving the original `logo.png` and `instagram qr.png` untouched).
