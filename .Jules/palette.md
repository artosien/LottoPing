## 2025-02-23 - ARIA labels on Icon-only Buttons
**Learning:** In ShadCN UI implementations, components like `<Button size="icon">` frequently lack built-in screen reader text alternatives, rendering them inaccessible or poorly communicated by screen readers. This happens consistently across multiple files in the project.
**Action:** Always explicitly verify and add `aria-label` attributes to icon-only buttons during initial implementation or reviews to ensure equitable accessibility for users relying on assistive technologies.
