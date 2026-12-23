# checkbox

2026-12-23. Transformation engine. Migrated.

## Changed

- `checkbox.tsx`: `Checkbox.Root` and `Checkbox.Indicator`. `disabled:` classes are now `data-disabled:`.
- `field.tsx`: `has-data-[state=checked]` is now `has-data-checked`.
- `table.tsx`: the 2px shift of a checkbox in a cell is gone. The checkbox is now `flex`, so it has no text baseline to correct.
- `label.tsx`: `peer-data-disabled:` dims the label of a disabled checkbox.
- Data table demos and `stepper-checklist`: `onCheckedChange` gives a boolean.

## Left alone

- The indeterminate state shows the check icon without a background, as before. No call site uses it.

## Behavior changes

- The control is a `<span>` with a hidden `<input>` next to it, not a `<button>`. `id` goes on the input, so `Label htmlFor` still works. `getElementById` gives the input.
- `checked="indeterminate"` is now the `indeterminate` prop.
- Enter submits the form. Space toggles the checkbox.

## Verify by hand

- Click the box and its label, and press Space.
- Look at the vertical position in a data table, in the header and in the rows.
