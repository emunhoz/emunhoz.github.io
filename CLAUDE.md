# emunhoz.github.io

Astro 7 portfolio and blog. Content lives in `src/content/{posts,work,lab}`.

## Commands

Use Bun for everything. The `--bun` flag in the scripts is required: the system Node is too old for Astro 7.

```sh
bun install
bun run dev       # dev server
bun run check     # type check with TypeScript 7 (also runs as a hook after edits to .astro/.ts)
bun run build
bun run preview
bun test          # src/lib/*.test.ts
```

Run `bun run build` before every commit. `/ship` does build, visual check, commit and push.

## Design decisions (settled; ask before changing)

- Minimalist: remove elements before adding controls. The footer and menu stay uncluttered.
- Accent: pool green (a nod to Brazil), `--accent` in `src/styles/global.css` (`#0e9f8a` light, `#2ee6c4` dark). Tested and rejected: Dutch orange, cobalt blue, flag green, gold/yellow, turquoise blue. The green is for marks only; body text stays neutral.
- Fonts: system stacks only (`Seravek…sans-serif`, `ui-monospace…`). No web fonts.
- No View Transitions title morph. It was removed for jank.
- Animations use only `transform` and `opacity` and respect `prefers-reduced-motion`.

## Gotchas

- `@keyframes` live in `src/styles/global.css` and `src/pages/index.astro`. The mobile menu rise animation was deleted once during a CSS cleanup. Check usages before removing any.
- Scroll-driven animations (reading progress) can be minified away. See commit `a7b206e`. After touching them, check that the progress bar starts at 0% and grows on scroll.
- Stylesheets are inlined on purpose to avoid render-blocking CSS. Don't switch back to linked CSS.
