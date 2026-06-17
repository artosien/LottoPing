
## 2023-10-27 - [a11y] Missing ARIA labels in Shadcn UI components
**Learning:** Icon-only buttons using Shadcn's `<Button size="icon">` pattern often miss crucial `aria-label`s since they only contain SVG icons (like `<Bell />`, `<Menu />`, `<X />`), leading to screen reader silence.
**Action:** Always verify `aria-label` presence when using `<Button size="icon">` or when mapping generic items to interactive icon structures.
