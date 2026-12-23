# toggle-group

2026-12-23. Transformation engine. Migrated.

## Changed

- `toggle-group.tsx`: `ToggleGroup` with `Toggle` items.
- All demos and examples: `type="multiple"` is now `multiple`, `type="single"` is gone.
- `chat-edit-mode`, `message-scroller-anchoring`, `stepper-workflow-status`: `value` is an array, and an empty array is ignored.

## Left alone

- The shadcn `spacing` prop is not added.

## Behavior changes

- `value` and `defaultValue` are always arrays, and `onValueChange` gives an array.
- With nothing pressed, the value is `[]`, not `''`.
- `rovingFocus` is gone, and `loop` is now `loopFocus`.
- A single group has the role `group` with `aria-pressed` items, not `radio` items.

## Verify by hand

- Press the active item in a controlled single group: it must stay pressed.
