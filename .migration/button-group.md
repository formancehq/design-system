# button-group

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/button-group.tsx`: `ButtonGroupText` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- No call site used `asChild`.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- `ButtonGroupText` now has `data-slot="button-group-text"`, as in the shadcn version.

## Verify by hand

- Look at a group with a text part.
