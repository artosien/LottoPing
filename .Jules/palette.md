## 2025-06-12 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Icon-only buttons (using `size="icon"`) throughout the app lack `aria-label` attributes, making them inaccessible to screen readers. This is a recurring pattern in ShadCN UI implementations where developers rely on the visual icon to convey meaning without adding the semantic text alternative.
**Action:** Always add an explicit `aria-label` to any `<Button size="icon">` or `<button>` that only contains an icon.
