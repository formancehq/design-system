# item

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/item.tsx`: `Item` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- `item-selectable` example and the mdx page.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `Item` now win over the classes of that element. Put the override in the `className` of `Item`.

## Verify by hand

- Select a row in `item-selectable`, with the pointer and with the keyboard.
