## 2024-05-19 - Redesign App UI to be Modern and Minimalist
**Learning:** Modern and minimalist app design patterns often prefer smaller corner radii (`rounded-xl` instead of `rounded-[3rem]`), flat colors (`bg-primary`, `bg-muted` over `bg-gradient`), and smaller shadow depths (`shadow-sm` instead of `shadow-2xl`).
**Action:** Apply regex-based sweeping changes when doing a codebase-wide style reduction to convert large border radii, drop shadows, and complex gradients to minimal, flat styles.
