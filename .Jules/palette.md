## 2024-04-24 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** In projects heavily utilizing Shadcn UI or custom components, buttons designated as `size="icon"` or containing only an icon often lack an accessible name, making them unintelligible to screen reader users. The visual context alone is insufficient for accessibility.
**Action:** Always verify that `<Button size="icon">` or custom icon-only `<button>` elements include an explicitly defined `aria-label` attribute describing their specific function (e.g., 'Close scanner' instead of just rendering an 'X' icon).
