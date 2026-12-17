# Launchpad

**English** | [Türkçe](README.tr.md)

Personal portfolio of **Musa Serkan Ergül** — a minimalist, motion-driven frontend application deployed on Vercel.
Live link: https://launchpad-one-kappa.vercel.app

## Overview

- **Act 1 — Landing:** Centered typographic hero on a Forest Charcoal (`#0F1412`) canvas.
- **Act 2 — Scroll Hub:** Scrolling smoothly docks the name into the centered navbar, activates an emerald (`#10B981`) cursor-reactive glow, and reveals 4 side-by-side category tabs at the bottom.
- **Act 3 — Dynamic Unfold:** Selecting a category mounts that section below with its own lazy-loaded [React Bits](https://reactbits.dev/) backdrop, syncs the URL (`/websites`, `/apps`, `/about`, `/cv`), and smoothly scrolls into view:
  - `01 / Websites` — `DotGrid` (`gsap` + 2D Canvas)
  - `02 / Apps` — `LetterGlitch` (2D Canvas)
  - `03 / About` — `Antigravity` (`ogl` WebGL)
  - `04 / CV` — `Lightfall` (`ogl` WebGL) with bilingual English & Turkish PDF downloads
- **Bilingual (`EN / TR`):** Full English and Turkish UI + content switcher in the top navbar.

## Tech Stack

- **Core:** React 19, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4
- **Motion & Graphics:** `motion`, `gsap`, `ogl`
- **Routing & Icons:** `react-router-dom` v7, `lucide-react`
- **Hosting:** Vercel (static SPA with `vercel.json` fallback)
