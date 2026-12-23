# radio-group-stacked

2026-12-23. Transformation engine. Migrated.

## Changed

- `radio-group-stacked.tsx`: same parts as `radio-group`. Props are the same.
- The 1px overlap is now a margin on each item. The hidden inputs would break `-space-y-px`.
- No shadcn reference exists for this component.

## Left alone

- The inner `<Label htmlFor={value}>`, as before.

## Behavior changes

- The control is a `<span>` with a hidden `<input>` next to it, not a `<button>`. `id` goes on the input, so `Label htmlFor` still works. `getElementById` gives the input.
- A button in `action` is now valid HTML, because the item is not a button.

## Verify by hand

- Look at the borders between items, and at the round corners.
- Hover, focus, select and disable an item.
