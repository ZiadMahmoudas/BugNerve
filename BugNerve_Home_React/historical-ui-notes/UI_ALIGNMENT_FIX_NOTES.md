# BugNerve UI Alignment Fix — v14

This pass fixes the visual mismatch between light and dark themes.

## Root causes fixed

- Light mode had v13 size overrides that dark mode did not receive.
- The public navbar used a 1440px container while page content used 1180px.
- Base dark navbar remained 78px high while light was overridden to 70px.
- Pricing uses `PageHero` without an image, but the component still reserved a two-column grid, squeezing the heading into the first column and leaving a large empty right side.

## Changes

- Public navbar and page content now share a centered 1180px max-width grid.
- Navbar height, brand size, link size, gaps and CTA dimensions are identical in light and dark.
- Theme switching now changes visual colors, not layout geometry.
- `PageHero` automatically adds `page-hero--text-only` when there is no image.
- Text-only heroes use one column with an 860px text measure.
- Page hero type scale was normalized to 46–64px desktop.
- Pricing cards/table/note now share a 1000px optical width.
- Responsive widths are normalized at 1240px / 1015px / 760px.
