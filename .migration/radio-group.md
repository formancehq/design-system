# radio-group

2026-12-23. Transformation engine. Migrated.

## Changed

- `radio-group.tsx`: `RadioGroup`, `Radio.Root`, `Radio.Indicator`. `disabled:` classes are now `data-disabled:`.

## Left alone

- The look of the dot. The shadcn version has a filled circle.

## Behavior changes

- The control is a `<span>` with a hidden `<input>` next to it, not a `<button>`. `id` goes on the input, so `Label htmlFor` still works. `getElementById` gives the input.

## Verify by hand

- Move with the arrow keys, and click a label.
