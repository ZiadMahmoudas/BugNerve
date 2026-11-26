# BugNerve v16 — PayPal-inspired Marketing Refresh

This refresh uses PayPal's information rhythm as inspiration only: a strong top navigation, full-width mega menus, large editorial sections, alternating color bands, lifestyle photography, and clear product actions. BugNerve branding, copy, functionality, and product UI remain original.

## Changed
- `src/components/layout/Navbar.jsx`
  - New white product navigation inspired by large SaaS/fintech sites.
  - Desktop mega menus for Product, Teams, and Developer.
  - Dedicated Developer area for docs, GitHub intelligence, Jira sync, and developer workspace.
  - Responsive mobile drawer.
- `src/pages/Home.jsx`
  - Entire homepage rebuilt with sequential editorial sections.
  - Large hero + real team photography.
  - AI Triage product panel.
  - Developer Intelligence section.
  - Jira + GitHub integration section.
  - Human review / role section.
  - Analytics / verification section.
  - Final product CTA.
- `src/components/layout/Footer.jsx`
  - Expanded Product / Teams / Developers / Company navigation.
- `src/styles.css`
  - New v16 design system appended at the end of the file.
  - New navbar, mega menu, colored content bands, responsive layouts, cards, and footer.

## Typography
- Manrope remains the primary marketing/application UI font.
- IBM Plex Mono remains available for technical identifiers where already used.

## Validation
- Babel JSX parse: PASS for Home.jsx, Navbar.jsx, Footer.jsx.
- PostCSS parse: PASS for styles.css.
- Full Vite build could not complete in the Linux sandbox because the uploaded Windows dependency tree does not contain Rollup's Linux native optional package.

## Local run
```bash
npm install
npm run dev
```
