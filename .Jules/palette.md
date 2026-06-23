## Palette's Journal
## 2024-05-14 - ShadCN UI Button accessibility
**Learning:** ShadCN `<Button size="icon">` components omit screen reader text, leading to empty interactive elements and accessibility issues.
**Action:** Always explicitly review and add an `aria-label` attribute when using or creating an icon-only button to ensure keyboard and screen reader accessibility.
