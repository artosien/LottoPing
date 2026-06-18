## 2024-06-18 - Missing ARIA labels on Icon-Only Buttons
**Learning:** Many interactive icon-only buttons (`<Button size="icon">` and circular buttons) in the global App Shell (like the mobile menu, alerts, and primary scan button) lack accessible names. This creates significant barriers for screen reader users navigating the core layout.
**Action:** Always verify `aria-label` is present on buttons where the icon acts as the sole content, especially in global layout and navigation components.
