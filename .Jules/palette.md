## YYYY-MM-DD - Initial Explore
**Learning:** Found several icon-only buttons missing `aria-label`s. This is a common accessibility issue.
**Action:** Adding `aria-label` to these components.

## 2024-06-27 - Icon Button Accessibility
**Learning:** The `<Button size="icon">` component in this ShadCN UI implementation does not inherently provide screen reader text alternatives, resulting in inaccessible interactive elements across multiple components.
**Action:** Explicitly verify and append `aria-label` attributes to all icon-only buttons to ensure keyboard and screen reader accessibility.
