# section-label

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/section-label.tsx`: `SectionLabel` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- `section-label-demo`, `section-label-detail-panel` and the mdx page.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `SectionLabel` now win over the classes of that element. Put the override in the `className` of `SectionLabel`.

## Verify by hand

- Look at the heading level in the DOM of the demo.
