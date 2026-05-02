## 2026-05-02 - Added ARIA labels to app-shell
**Learning:** The AppShell component (src/components/layout/app-shell.tsx) uses several Shadcn `Button` components with `size="icon"` (e.g., for Alerts, Menu, Wallet close, and the central Scan button in the mobile nav) that previously lacked explicit `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always verify that icon-only buttons, especially those functioning as structural triggers for global overlays (Sheets, Dialogs) in layout components, have descriptive `aria-label` attributes.
