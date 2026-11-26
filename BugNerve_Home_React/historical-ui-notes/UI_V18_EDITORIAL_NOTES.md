# BugNerve v18 — editorial homepage

This version is based on v17 Typography & Theme Report. Existing React routes, role dashboards, auth screens, and source project documentation are retained. The public homepage and shared public navigation/footer/helpers are updated. This is a frontend prototype, not a deployed backend.

## Design direction
- PayPal: https://www.paypal.com/us/home — full-width editorial photo mosaic, cyan introduction, split image/text panels, stacked workflow cards, human-control section, photographic transitions, dark blue interactive mode selector, illustrative chart, closing cyan section. The rewards collage is intentionally omitted.
- Linear: https://linear.app/ — show a usable product preview rather than abstract AI claims.
- Stripe: https://stripe.com/ — distinct feature storytelling and consistent containers.
- User's two-ribbon reference: opposite diagonal running text strips, with a pause control and reduced-motion support.
- Manrope plus IBM Plex Mono for identifiers. The new home, header and footer use an aligned 1180px container with shared responsive breakpoints. Fixed-color editorial bands retain their intentional palette in either theme.

## Functionality
- Interactive issue selection and reversible sample assignment; no real issue is changed.
- Standalone, Jira-connected and GitHub-context tabs (GitHub context is an integration, not a third mutually exclusive project mode).
- FAQ accordion, back-to-top, and a locally implemented project guide with prepared topic answers. No LLM or API key is used. The guide runs in the browser.
- Unsplash images are referenced by URL in Home.jsx. Internet access is required to load them; a CSS graphic fallback is included. Image downloads and live-site visual comparison could not be verified in the restricted environment.

## Checks
- 78 JS/JSX sources parsed with Babel; 3 CSS files parsed with PostCSS, no late @import statements.
- Chromium isolated component harness using the original React dependencies and MemoryRouter: home rendered, issue selection/acceptance, workflow mode switch, assistant response and back-to-top passed; no JavaScript page errors. Desktop hero bounding box matched between Light and Dark at 1440px; 390px mobile document scroll width equaled viewport width. External images and fonts were blocked in this test; local logo asset exists in source. The harness is not a Vite production build.
- npm ci could not complete in the restricted environment; production Vite build remains unverified. Run `npm ci` then `npm run build` locally or on Vercel before deployment.

## Run
From BugNerve_Home_React: `npm ci`, then `npm run dev`. To make a production bundle: `npm run build`.
