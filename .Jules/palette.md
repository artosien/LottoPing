## 2024-06-03 - Missing ARIA Labels on Icon-only Buttons
**Learning:** In this application's components (especially `app-shell`, `ticket-scanner`, and `draw-alerts`), `<Button size="icon">` elements and custom icon buttons frequently omit `aria-label`s, rendering them inaccessible to screen readers.
**Action:** Always verify and add `aria-label`s to any button containing only an icon component, both within custom ShadCN button instances and bespoke `<button>` elements mapping over icon arrays.
