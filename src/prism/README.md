# Prism components

Copied from Prism (github.com/Sammii-HK/prism, `app/lib`) at commit db18633, the way Prism is meant to be used for
now: one file per component, copied in, no runtime dependencies.

- `primitives/`: colour functions (`gradient.ts`), `SpotlightCard`, `CursorGlow`
- `hooks/`: the shared attention point (mouse, touch and keyboard) and the reduced-motion clock
- `components/`: `PulseDot`, `AnimatedBorder`

Unchanged apart from comments (em dashes replaced, for `scripts/lint-copy.mjs`). Re-copy from Prism to update.
