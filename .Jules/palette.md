## 2025-02-14 - Initial Accessibility Check
**Learning:** Icon-only buttons used for layout navigation and closing drawers/sheets lack `aria-label` attributes, which impairs screen reader usability and general accessibility. This is a recurring issue across multiple components (e.g., `app-shell.tsx`, `ticket-scanner.tsx`, `draw-alerts.tsx`).
**Action:** Ensure all `size="icon"` buttons or visually icon-only buttons include descriptive `aria-label`s.
