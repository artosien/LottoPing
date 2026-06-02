## 2024-05-15 - Missing ARIA label on Center Floating Action Button
**Learning:** Found a center floating action button in mobile navigation (`app-shell.tsx`) that relies solely on visual context (`<item.icon>`) but lacks text or an `aria-label`. Screen reader users will not know what this button does. This is a common pattern in mobile apps that needs to be accessible.
**Action:** Always add `aria-label` to visually icon-only interactive elements in navigation components like `app-shell.tsx`.
