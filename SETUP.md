# Mahalakshmi Ethnic Wear — Redesign Setup & Media Guide

## Tech Stack
- **Framework**: Next.js 15 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4 + `@fontsource/playfair-display` & `@fontsource/dm-sans`
- **Motion & Scroll**: Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll
- **3D WebGL**: Three.js + React Three Fiber + Drei. Phones get a lighter "lite" tier (fewer particles, capped pixel ratio, paused off-screen); only reduced-motion / data-saver / very old devices fall back to CSS.
- **CSS 3D showcase**: temple-arch edits, cover-flow looks, flip colour cards, curved reel arc, film wall — all touch/swipe friendly.

## Local Development
```powershell
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Typecheck & Production Build
npx next typegen
npx tsc --noEmit
npm run build
npm run start
```
Open [http://localhost:3000](http://localhost:3000).

## Central Configuration
All phone numbers, social handles, Google Maps link, brand colors, copy, and media paths live in:
- `src/config/siteConfig.ts`
- `src/config/showcase.ts` (edits, looks, colour cards, film wall images)

## Where to Drop Your Media Assets
- **Logo**: `public/assets/logo.png` (and `public/assets/logo.webp`)
- **Images**: `public/assets/images/*`
- **Videos**: `public/assets/videos/*.mp4` + matching `*-poster.jpg` and `*-poster.webp`

## Deploy to Vercel / Netlify
- **Vercel**: Connect the repository, keep Framework Preset as **Next.js**, Build Command `npm run build`, and deploy.
- **Netlify**: Connect the repository with Next.js runtime enabled, Build Command `npm run build`.
