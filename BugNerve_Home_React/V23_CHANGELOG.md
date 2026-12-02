# BugNerve V23 — Pricing and integrations

Based on V22 Mobile & Tablet; retains responsive homepage, sticky workflow cards, marquee, navigation, dashboard theme and footer.

- Pricing page redesigned using existing BugNerve theme tokens: Free and Pro, 14-day trial, categorized collapsible comparison, sticky comparison header and FAQ. Paid price intentionally unspecified.
- Shared GitHub/Jira showcase on Home, Pricing and Integrations. Auto-rotation every 6.5 seconds while visible, with manual provider buttons and pause controls; reduced-motion preference disables automatic rotation.
- Back to top is hidden until scrollY exceeds 400 px; thin themed browser scrollbar.
- Registration shows GitHub/Jira workspace integrations only. GitHub/Google sign-in buttons remain separate OAuth prototypes and now explain that backend configuration is needed. No live provider authentication or synchronization is implemented.
- Visible demo provider content is aligned to GitHub and Jira. Original architecture and database documents are retained as historical specifications.
- Preview testing: local React/CJS preview with memory router, simulated viewport sizes. Native Vite build could not be completed in this environment because npm installation failed and the bundled dependencies target Windows (missing Linux Rollup binding). Use npm ci and npm run build in your own environment. Preview screenshots may omit externally loaded images/fonts because network access is blocked.

Run from the directory containing package.json:

```sh
npm ci
npm run dev
npm run build
```
