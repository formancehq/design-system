# radio-group-card

2026-12-23. Transformation engine. Migrated.

## Changed

- `radio-group-card.tsx`: same parts as `radio-group`. Props are the same.
- No shadcn reference exists for this component.

## Left alone

- The inner `<label htmlFor={value}>`. It points to an id that usually does not exist, as before.

## Behavior changes

- The control is a `<span>` with a hidden `<input>` next to it, not a `<button>`. `id` goes on the input, so `Label htmlFor` still works. `getElementById` gives the input.

## Verify by hand

- Hover, focus, select and disable a card.
- Look at a card with children: a `<button>` centers its text, a `<span>` does not.
