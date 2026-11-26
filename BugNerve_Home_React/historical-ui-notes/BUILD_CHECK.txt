# BugNerve v19 — Theme and Homepage Fix

Base: v18 Editorial Website. Existing routes, mock data, roles and application logic are retained.

- `src/theme-v19.css` is imported last. Shared palette resolves legacy hard-coded white cards, dark navigation contrast, badges/controls, table surfaces and dashboard typography. Dark marketing sections use one navy palette; light retains editorial colors. Mobile app shell returns to a single column when sidebar is hidden.
- Two animated ribbons appear directly after the hero. Five stacked workflow cards remain visible even if the intersection observer fails; entry animation is progressive enhancement. Reduced-motion preferences are supported.
- Back-to-top and local project assistant are rendered through a body portal. Back-to-top is always visible, even at the top of the page.
- Release marker: package version 19.0.0 and `meta[name=bugnerve-release]` in index.html. The public landing page starts with “Good software starts with better fixes.”

## Verification
CSS parsed with PostCSS. A Chromium component/runtime test used a temporary custom JS bundle (MemoryRouter in the test harness only), local asset data and existing project dependencies. Verified both ribbons running, five cards, back-to-top returns scrollY to 0, dark mega menu active button, dark card backgrounds across Admin/Team Leader/Developer/Tester and AI Triage, 390px homepage and developer widths, and no page errors in those tests. External photos/fonts blocked in test environment; fallback shown. Actual Vite production build and live Vercel deployment are not verified. Assistant is a local FAQ guide, not a connected AI model.

## Run / deploy
From BugNerve_Home_React, run `npm ci`, `npm run dev`, then `npm run build`. Use this source directory as Vercel Root Directory. No node_modules or dist included. Replace the existing frontend source with this revision (preserving any independent backend changes), then redeploy the frontend branch. Verify package version and release meta before testing a deployed page.
