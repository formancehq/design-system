# marker

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/marker.tsx`: `Marker` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- `marker-link-button` example and the mdx page.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `Marker` now win over the classes of that element. Put the override in the `className` of `Marker`.

## Verify by hand

- Click the link marker and the button marker.
