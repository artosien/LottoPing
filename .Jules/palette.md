## 2024-05-24 - Minimalist UI Redesign
**Learning:** The application follows a modern, minimalist UI style. Heavy drop-shadows, large corner radii, glass-morphism, and complex background gradients contradict this aesthetic. When converting gradients on images/hero sections to flat colors, opacity modifiers (e.g., `bg-black/60`) must be used to preserve legibility and content visibility.
**Action:** Default to monochrome/grayscale color palettes, flat backgrounds (`bg-muted`, `bg-background`), subtle borders, small corner radii (`rounded-lg`, `rounded-xl`), and small shadows (`shadow-sm`).
