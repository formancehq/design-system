# card

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/card.tsx`: `CardTitle` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- The mdx page.
- Leftover scan is clean.

## Left alone

- The shadcn Base UI `CardTitle` is a plain `div`. We keep a polymorphic title, because it sets the heading level.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `CardTitle` now win over the classes of that element. Put the override in the `className` of `CardTitle`.

## Verify by hand

- None.
