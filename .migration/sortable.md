# sortable

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/sortable.tsx`: `SortableContent`, `SortableItem` and `SortableItemHandle` use `useRender`. `asChild` is now `render`. `useRender` merges the refs.
- `lib/compose-refs.ts` is deleted, also from `registry.json`. Nothing uses it.
- `sortable-demo`, `sortable-horizontal`, `filter-bar.tsx`, `filter-builder.tsx`, `key-value-input.tsx` and the mdx page.
- Leftover scan is clean.

## Left alone

- All the dnd-kit logic. The props are spread, not merged with `mergeProps`: the dnd-kit listeners replace a handler with the same name, as before.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of the sortable part now win over the classes of that element.

## Verify by hand

- Drag a row with the pointer, and with the keyboard (Space, arrows, Space), in the demo and in the filter builder.
- Check that a disabled key-value row cannot move.
