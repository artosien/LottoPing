## 2024-05-18 - Missing ARIA labels on Icon Buttons
**Learning:** ShadCN UI `<Button size="icon">` implementations frequently lack screen reader alternatives because they only contain an SVG icon without text.
**Action:** Explicitly verify and add `aria-label` attributes to all icon-only buttons to ensure they are accessible to screen readers.
