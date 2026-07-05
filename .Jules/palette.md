## 2023-10-27 - Added ARIA labels to icon-only buttons
**Learning:** In ShadCN UI and custom interfaces with icon-only buttons (like mobile navbars and modal closures), developers frequently omit text alternatives, breaking screen reader accessibility. It's critical to always check `size="icon"` button configurations for `aria-label` or `sr-only` content.
**Action:** Always verify `aria-label` attributes on `<Button size="icon">` and similar standalone icon implementations during review.
