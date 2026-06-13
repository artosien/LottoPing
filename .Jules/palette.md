## 2024-05-18 - Missing aria-label on icon-only Buttons
**Learning:** Discovered a pattern where icon-only ShadCN `<Button size="icon">` components and standard `<button>` tags lacking inner text are frequently missing `aria-label` attributes across layout and page files, which causes a major accessibility issue for screen-reader users.
**Action:** Explicitly verify and add `aria-label` attributes to any interactive icon-only element, regardless if it's a `<Button>` component or plain `<button>`.
