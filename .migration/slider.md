# slider

2026-12-23. Transformation engine. Migrated.

## Changed

- `slider.tsx`: `Control > Track > Indicator`, and `Thumb`. The component is generic, so `onValueChange` gives the same type as `value`.
- `message-scroller-previous-context.tsx`: `value` is a number.

## Left alone

- `aria-label` stays on the root, as before. It names the group, not the thumb input.

## Behavior changes

- `value` and `defaultValue` can be a number or an array.
- `onValueCommit` is now `onValueCommitted`.
- Without a value there is one thumb. Before, there were two.
- The focus ring uses `has-focus-visible`, because the focus is on an input in the thumb.

## Verify by hand

- Drag, use the arrow keys, and look at the focus ring.
- Look at the thumbs at the two ends, and at a vertical slider.
