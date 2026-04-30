## 2026-04-30 - Accessibility of Icon-Only Buttons
**Learning:** I discovered a pattern across the app where icon-only buttons (like mobile navigation and close buttons) frequently lack `aria-label` attributes. Without these, screen readers announce them generically (e.g., just 'button'), which creates a significant barrier for users relying on assistive technologies.
**Action:** Always include an explicit `aria-label` attribute on icon-only buttons, especially in global UI components and mobile layouts like headers and bottom navigation bars.
