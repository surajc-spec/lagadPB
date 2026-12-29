# Lagad's Nutrition — D2C Storefront Redesign

A mobile-first D2C e-commerce redesign concept for **Lagad's Nutrition** (High Protein Peanut Butter, Pune, India), built to replace exposed template copy, broken homepage checkout validation, and low-converting product cards.

## Tech Stack
- **React 19 + Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite` with `@theme` design tokens)
- **React Router** (`/` home, `/product/:slug` product detail pages, `*` 404 fallback)
- **Fonts:** League Spartan (headings) & Space Grotesk (body)

## Key Features
- **Ken Burns Hero Carousel:** Crossfading slides with directional teal scrim, touch swipe, keyboard navigation, and pause-on-hover.
- **Shared Product Selection Hook:** `useProductSelection` powers both `ProductCard` and `ProductPage` so size toggles (`1kg` / `500g`), `₹/100g` math, savings, and quantity stay in sync.
- **Persistent WhatsApp Cart Drawer:** Merges duplicate `id + size` items, persists to `localStorage`, locks background scroll, and generates a formatted **Order on WhatsApp** message via `VITE_WHATSAPP_URL`.
- **Mobile Polish & SEO:** Animated hamburger menu, `scroll-mt-20` anchor offsets, `overflow-x-auto` comparison table, and React 19 per-page `<title>` tags.

## Local Setup
```bash
npm install
# Add VITE_WHATSAPP_URL=https://wa.me/91XXXXXXXXXX in .env
npm run dev
```

## What I'd Improve Next
- Swap lifestyle placeholder photos for real studio & founder photography from Jai Lagad, and verify the exact per-100g nutrition table from the physical jar label.
- Convert hero/product images to `.webp` (<200 KB) for even faster 3G/4G mobile loads.
- Add Razorpay / UPI Express Checkout alongside the WhatsApp order flow.
