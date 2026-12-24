# VishantDevX — Portfolio

A responsive developer portfolio for Vishant Kumar, built on the approved dark design system. Content is sourced from Vishant Kumar's résumé and verified GitHub repositories. Tagline: Code. Create. Evolve.

## Stack

- React 19, Vite 8, JavaScript, Tailwind CSS 4
- React Router DOM 7
- GSAP 3 (ScrollTrigger, SplitText, `@gsap/react`) + Lenis
- Three.js + React Three Fiber
- ESLint

## Scripts

```bash
npm install
npm run dev      # local development
npm run lint     # ESLint
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  animations/   GSAP registration, SplitText heading reveals, card tilt
  components/   navbar, footer, loader, cursor, project previews, icons
  data/         portfolio.js — single content source
  hooks/        Lenis, magnetic buttons, page/scroll animations
  layouts/      MainLayout — nav, outlet, footer, titles, scroll reset
  pages/        Home, About, Skills, Projects, Experience, Resume, Talk, Contact
  styles/       nocturne.css (design system), app.css (React layer), fonts/
  three/        HeroScene (tier detection), WebGLHero (R3F scene), SceneFallback
public/
  favicon.svg
  Vishant_Kumar_Resume.pdf
  assets/projects/*.webp
```

## Content and assets

- Personal details, projects, skills, education and links live in `src/data/portfolio.js`.
- The résumé PDF is served from `public/Vishant_Kumar_Resume.pdf` and embedded on `/resume` with download and open-in-new-tab actions.
- Project screenshots are optimized WebP files in `public/assets/projects/`; CSS previews remain as fallbacks for projects without screenshots.
- Fonts are local WOFF2 files in `src/styles/fonts/`.

## Motion and performance

- GSAP handles route entrances, SplitText heading reveals, staggered ScrollTrigger batch reveals, and desktop-only card tilt; `prefers-reduced-motion` disables motion effects.
- The Three.js hero is lazy-loaded and split into `full`, `lite` (mobile/low-power) and `off` (reduced motion or unsupported WebGL) tiers. Rendering pauses off-screen and on hidden tabs, and geometries/materials are disposed on unmount.
- Route pages and the WebGL scene are code-split; Vite emits a `>500 kB` warning for the deferred `three-vendor` chunk (Three.js + R3F), which is expected and not hidden.

## Deployment

Build with `npm run build` and host `dist/` as a static SPA with a fallback to `index.html` for client-side routes. Enable Brotli compression and long-term immutable caching for `/assets/*` on the hosting platform.

The contact form validates input and hands off to the visitor's email app via `mailto:`; there is no backend submission endpoint.
