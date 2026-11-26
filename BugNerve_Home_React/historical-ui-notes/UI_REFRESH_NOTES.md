# BugNerve UI Refresh v13

## Direction
A calmer, human-designed SaaS interface: light surfaces, compact data tables, restrained blue accents, clear hierarchy, and fewer decorative gradients.

## Typography
- Primary UI: Manrope (400 / 500 / 600 / 700 / 800)
- Technical labels / IDs: IBM Plex Mono

## Core changes
- Public home page rebuilt around a product-first hero and real workflow story.
- Public navigation simplified.
- Light theme is now the default.
- Shared AppShell restyled so Admin, Team Leader, Developer and Tester inherit the same design system.
- Top bar shows Jira / GitHub connection state instead of a generic AI-online label.
- Team Leader AI Triage rebuilt as a table + selected-bug details + AI analysis + activity layout.
- Existing routes, role navigation and modal flows are preserved.
- Added Unsplash engineering-team photography on the public home page.

## Changed files
- `BugNerve_Home_React/src/App.jsx`
- `BugNerve_Home_React/src/pages/Home.jsx`
- `BugNerve_Home_React/src/components/layout/Navbar.jsx`
- `BugNerve_Home_React/src/app/components/AppShell.jsx`
- `BugNerve_Home_React/src/app/pages/leader/AITriageQueuePage.jsx`
- `BugNerve_Home_React/src/styles.css`

## Validation
The changed JSX files were parsed successfully with Babel's JSX parser.
A full Vite build was not possible in the Linux workspace because the uploaded `node_modules` were created on Windows and did not include the Linux Rollup native optional dependency. This package intentionally excludes `node_modules`; run `npm install` on the target machine before `npm run build`.
