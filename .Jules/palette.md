## 2024-05-21 - Mobile Navigation Accessibility
**Learning:** Mobile-specific navigation patterns (like center floating action buttons in tab bars) often drop labels for aesthetics, resulting in completely unlabelled interactive elements for screen readers.
**Action:** Always ensure visually icon-only interactive elements in responsive layouts retain programmatic labels via `aria-label` or visually hidden text.
