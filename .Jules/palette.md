
## 2024-06-14 - Missing ARIA labels on Icon-Only Buttons
**Learning:** ShadCN's Button component with `size="icon"` is frequently used for icon-only buttons but doesn't enforce accessibility labels by default. Many primary navigation elements and controls in the app lacked screen reader text.
**Action:** Always explicitly check and add `aria-label` attributes whenever using icon-only buttons to ensure they are accessible to screen readers.
