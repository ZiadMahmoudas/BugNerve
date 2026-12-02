# BugNerve V24 — reconstructed from supplied V12

This is a new reconstruction, not the original V24 archive. Existing application routes, mock data and repository documentation are preserved except for provider copy and mock provider adjustments. The frontend is a prototype, not connected to authentication or integration APIs.

## Run
Use Node 22 (22.12+), then `npm ci` and `npm run dev` from this directory. `npm run build` creates the production output. The archive intentionally excludes node_modules, .git and old dist. Unsplash photography and Google Fonts require internet; photographic panels have CSS fallback backgrounds. The Jira photo is a team-planning stock image, not an official Jira photo or endorsement.

## Reconstructed changes
- GitHub and Atlassian auth buttons with explicit backend-required notices; removed repeated engineering integrations box.
- GitHub and Jira photographic showcase with auto-rotation, pause, manual selection and touch swipe.
- Free and Pro pricing cards, grouped comparison, FAQ; no invented Pro price.
- Dropdown navbar, mobile drawer, scrolling help and back-to-top, footer rolling links.
- Home marquee, hero entrance, size-aware stacked cards and motion preferences.
- Searchable documentation topic navigation and independent sidebar scrolling; concise guide content, not full API reference.

## Verification
Babel parsed all source JS/JSX modules. The Vite production build cannot run in this environment because the uploaded Windows node_modules lacks Linux Rollup native dependencies and npm network access is unavailable. Install dependencies on your computer. No real OAuth or provider APIs were tested.
