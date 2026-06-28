## 2025-02-28 - Icon-only buttons lacking ARIA labels
**Learning:** Many interactive icon-only buttons (`<Button size="icon">`) across the application lack `aria-label`s, creating an accessibility gap for screen reader users who cannot visually interpret the icon's purpose (e.g., "Menu", "Notifications", "Close").
**Action:** Explicitly verify and add `aria-label` attributes to all icon-only buttons, specifically `<Button size="icon">` from ShadCN UI components, during accessibility audits.
