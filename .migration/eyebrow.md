# eyebrow

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/eyebrow.tsx`: `Eyebrow` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `span`.
- No call site used `asChild`.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `Eyebrow` now win over the classes of that element. Put the override in the `className` of `Eyebrow`.

## Verify by hand

- None.
