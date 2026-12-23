# switch

2026-12-23. Transformation engine. Migrated.

## Changed

- `switch.tsx`: `Switch.Root` and `Switch.Thumb`. State classes are `data-checked:` and `data-unchecked:`.
- `size`, as in shadcn: `sm` or `default`. The default is `default`.

## Left alone

- The look of the default size.

## Behavior changes

- The control is a `<span>` with a hidden `<input>` next to it, not a `<button>`. `id` goes on the input, so `Label htmlFor` still works. `getElementById` gives the input.

## Verify by hand

- Toggle with a click, with Space, and with the label.
