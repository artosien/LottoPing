## 2025-02-18 - Missing ARIA Labels on ShadCN UI Icon Buttons
**Learning:** Found a recurring accessibility issue where ShadCN UI buttons with `size="icon"` frequently lack built-in screen reader text alternatives (`aria-label`) in this app's components, including `app-shell`, `ticket-scanner`, and `draw-alerts`.
**Action:** Consistently verify and add `aria-label` attributes to all icon-only interactive elements and Buttons without visible text across the application.
