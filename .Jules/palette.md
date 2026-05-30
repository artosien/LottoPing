## 2025-05-30 - Focus Rings in Navigation
**Learning:** Found multiple `button` tags used for navigation menus that lacked `focus-visible:ring` attributes. Because users often tab through these, lacking focus visible styles makes the web app hard to navigate.
**Action:** Always add focus visible outlines or rings like `focus-visible:ring-2` for keyboard accessibility on all `button` or clickable `div` elements without it.
