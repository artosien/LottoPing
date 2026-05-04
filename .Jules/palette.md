## 2026-05-04 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Found multiple instances of `<Button size="icon">` components across the app (like AppShell, TicketScanner, DrawAlerts) that lack `aria-label` attributes. This is a common accessibility issue that makes it difficult for screen reader users to understand the purpose of the buttons.
**Action:** Add `aria-label` attributes to all `size="icon"` buttons to ensure they are accessible. This pattern should be consistently applied whenever an icon-only interactive element is used.
