# Urban Vital — Changelog

## [1.15.0] - 2026-08-06

### Exclusive Split-Screen Hero Layout
- **Removed Centered Splash Layout**: Completely removed the Centered Splash (Direction A) layout code path and layout toggle switch from the top-right (`SplashHero.tsx`).
- **Exclusive Split-Screen Layout**:
  - Left column: Editorial headline (*Four Flavours. One Honest Scoop.*), trust badges, FSSAI licensing note, CTA buttons, and 4.9/5 parent review stars.
  - Right column: Interactive "Nature to Nutrition" visual story with continuous converging botanical flow paths, assembled pouch focal point, and interactive flavour switcher bar.

### Regression Checklist Passed
- [x] Nav links on every page route to correct shareable URLs (`/`, `/shop`, `/products/:id`, `/cart`, `/checkout`, `/order-confirmation`).
- [x] Exclusive Split-Screen hero layout renders cleanly without layout toggle switches.
- [x] Adding/removing products updates cart count, totals, and localStorage.
- [x] Checkout form validates 6-digit PIN code and auto-focuses first invalid field.
- [x] All 4 product theme colors render cleanly without style bleeding.
- [x] Layout is responsive down to 768px, 480px, and 375px viewport widths.
