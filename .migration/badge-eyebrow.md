# badge-eyebrow

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/badge-eyebrow.tsx`: `BadgeEyebrow` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `span`.
- No call site used `asChild`.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- `render` works. Before, `asChild` could not work: the Radix `Slot` got more than one child.

## Verify by hand

- Look at the badge demo.
