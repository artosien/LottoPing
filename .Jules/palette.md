## $(date +%Y-%m-%d) - Icon-only buttons lacking ARIA labels
**Learning:** In the App Shell layout component, several essential icon-only buttons (like Menu, Alerts, and mobile navigation items) were missing `aria-label`s, rendering them inaccessible to screen readers. This is a common pattern when building highly visual components with tools like ShadCN UI.
**Action:** Explicitly audit icon-only `<Button size="icon">` usages and add descriptive `aria-label` attributes to ensure keyboard and screen reader accessibility.
