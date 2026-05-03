## 2024-05-24 - Accessibility pattern for icon-only buttons in the AppShell

**Learning:** The application extensively uses `size="icon"` with Shadcn `Button` components for UI elements like notification bells, mobile menu triggers, and panel close actions. These frequently lack inherent text descriptions, posing a recurring accessibility challenge for screen reader users.

**Action:** Whenever introducing or modifying icon-only buttons in the global layout or major features, prioritize adding explicit, descriptive `aria-label` attributes to ensure they are fully accessible.
