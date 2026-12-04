# BugNerve Frontend

## Run locally

Use Node.js 22 LTS (22.12 or newer). From the project directory:

```sh
npm ci
npm run dev
```

For production, run `npm run build`. Preview with `npm run preview`.

## Source layout

- `src/pages/` — public pages and route-specific styles.
- `src/components/` — shared layout, marketing and UI components.
- `src/app/` — role-based workspace screens, components and demonstration data.
- `src/hooks/` — scrolling and reveal behavior.
- `src/data/` — shared public and documentation content.
- `src/styles.css` — base and shared UI rules.
- `src/theme.css` — theme tokens and theme-dependent colors.
- `src/pages/marketing.css`, `components.css`, `responsive.css` — marketing, shared component and responsive rules, loaded in that order.
- `src/pages/pricing.css` — pricing-specific styles.

This frontend is an interactive prototype. Authentication, billing, AI inference and external integrations require backend implementation.

The generated `dist/` directory and dependencies are intentionally excluded from source archives.
