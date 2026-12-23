# toggle-group

2026-12-23. Transformation engine. Migrated.

## Changed

- `toggle-group.tsx`: `ToggleGroup` with `Toggle` items. It is generic, as in Base UI: with a typed `value`, `onValueChange` gives the same type.
- All demos and examples: `type="multiple"` is now `multiple`, `type="single"` is gone.
- `chat-edit-mode`, `message-scroller-anchoring`, `stepper-workflow-status`: `value` is an array, and an empty array is ignored.

## Left alone

- The items touch by default. The `spacing` prop of shadcn is there, with the default `0`.
- The radio groups, the menu radio groups, `accordion` and `navigation-menu` are not generic, as in shadcn. Their value is `any` in Base UI, so a typed `onValueChange` works with no cast.

## Behavior changes

- `value` and `defaultValue` are always arrays, and `onValueChange` gives an array.
- With nothing pressed, the value is `[]`, not `''`.
- `rovingFocus` is gone, and `loop` is now `loopFocus`.
- A single group has the role `group` with `aria-pressed` items, not `radio` items.

## Verify by hand

- Press the active item in a controlled single group: it must stay pressed.
