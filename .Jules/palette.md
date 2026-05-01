## 2025-02-20 - Add ARIA labels to AppShell Icon Buttons
**Learning:** Found several icon-only buttons (like Menu, Notifications, and Close Tickets) inside the global `AppShell` navigation component that lacked `aria-label` attributes. This is a common pattern when using UI component libraries where the `size="icon"` prop is used without providing accessible names.
**Action:** When working on navigation shells and overlay triggers, always perform a `grep` for `size="icon"` and ensure `aria-label` is present to support screen reader users.
