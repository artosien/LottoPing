## 2024-06-01 - Mobile Navigation Accessibility
**Learning:** In mobile navigation patterns (e.g., `app-shell.tsx`), visually icon-only interactive elements (like center floating action buttons) are frequently missing programmatic labels and keyboard focus states.
**Action:** Always ensure visually icon-only interactive elements retain programmatic labels via `aria-label` and include `focus-visible` utility classes for keyboard accessibility.
