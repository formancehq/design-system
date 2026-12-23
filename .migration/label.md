# label

2026-12-23. Transformation engine. Migrated.

## Changed

- `label.tsx`: a native `<label>`. No dependency.

## Left alone

- All call sites.

## Behavior changes

- A double click on the label does not call `preventDefault`. `select-none` prevents the text selection.

## Verify by hand

- Click a label of an input, a checkbox and a switch.
