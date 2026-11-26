# BugNerve V22 — Mobile & tablet refinement

## Run locally
Use Node.js 22 LTS (22.12+ recommended). Extract this archive, open the single `BugNerve_Home_React` project directory, then run:

```sh
npm ci
npm run dev
```

To create a production bundle: `npm run build`.

## V22 changes
- Responsive homepage layouts for 320–1100px, with compact workflow cards, larger tap targets, tablet layouts, readable text and responsive hero/FAQ/chart.
- Scroll-triggered entrance motion on touch and desktop; 3D hero tilt driven by scrolling; chart entrance, existing floating cards, two-direction marquee and scroll-grow effects retained.
- Sticky workflow cards are enabled dynamically only when each card fits fully below the header. Short landscape displays and reduced-motion preferences use ordinary document flow instead.
- Native touch scrolling on coarse-pointer devices; Lenis remains for desktop wheel input. Responsive public-page reveals use vertical motion to avoid horizontal overflow.
- Existing V21 docs, footer animation, public routes and role-based demonstration data retained.

## V21 changes
- V20 homepage, role routes, and local demonstration data retained.
- Documentation: desktop sticky sidebar with independent native scrolling; 14px navigation and 16px article body; mobile drawer with touch scrolling; 48 navigable topics including the original overview; topic selection in query string; search results, selected state, next/previous navigation and links to related demo screens.
- Footer and shared buttons: vertically rolling text + arrow on hover/focus, with reduced-motion support.
- Product, AI Triage, Developer Intelligence, Integrations, How it works, About, Contact: theme-aware CSS product artwork instead of generic remote photos. Shared feature cards and pricing/CTA styling use the V20 blue/slate palette.
- No external APIs, AI inference, provider authentication, account security, or billing are connected. Documentation summarizes the proposed system and current prototype.

## Verification
Chromium preview via a local test bundle built from the supplied dependencies: desktop nested scrolling, topic selection, search, footer hover, mobile navigation, and public route renders tested. The bundled Vite production build could not be verified because the supplied node_modules lacks the Linux Rollup native dependency. Install dependencies fresh on your computer; node_modules is deliberately not shipped. Screenshots are in `qa-v21/`.

V22 Chromium emulation: homepage checked at 320×568, 360×640, 390×844, 430×932, 768×1024, 820×1180, 1024×768, 844×390 and 1440×900. Screenshots: `qa-v22/`. Native physical Safari/Android device testing and production Vite build are not verified in this environment.
