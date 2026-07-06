## 2025-02-28 - Add ARIA labels to icon-only buttons
**Learning:** Shadcn UI's `<Button size="icon">` lacks built-in text alternatives for screen readers. Using them without `aria-label` results in completely inaccessible interactive elements.
**Action:** Always add `aria-label` when using `size="icon"` to ensure screen readers can announce the purpose of the button.
