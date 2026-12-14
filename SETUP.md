# Mahalakshmi Ethnic Wear — Redesign Setup & Media Guide

## Tech Stack
- **Framework**: Next.js 15 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4 + `@fontsource/playfair-display` & `@fontsource/dm-sans`
- **Motion & Scroll**: Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll
- **3D WebGL**: Three.js + React Three Fiber + Drei (with automatic fallback on mobile/low-end/reduced-motion)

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

## Where to Drop Your Media Assets
- **Logo**: `public/assets/logo.png` (and `public/assets/logo.webp`)
- **Images**: `public/assets/images/*`
- **Videos**: `public/assets/videos/*.mp4` + matching `*-poster.jpg` and `*-poster.webp`

## Deploy to Vercel / Netlify
- **Vercel**: Connect the repository, keep Framework Preset as **Next.js**, Build Command `npm run build`, and deploy.
- **Netlify**: Connect the repository with Next.js runtime enabled, Build Command `npm run build`.
