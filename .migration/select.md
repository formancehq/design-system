# select

2026-12-23. Transformation engine. Migrated. See the blocker below before use in an app.

## Changed

- `registry/default/ui/select.tsx`: `Portal > Positioner > Popup > List`. `position` is now `alignItemWithTrigger`, default `false` (the same as `popper`).
- All call sites with a label that is not the value: `items` on the root.
- `filter-parts.tsx`, `code-navigator.tsx`, form examples: `onValueChange` can give `null`.
- Leftover scan is clean.

## Left alone

- `command` and the filter field picker: `cmdk` is not Radix.

## Behavior changes

- BLOCKER in a modal Radix overlay (`dialog`, `sheet`, `alert-dialog`): the popup opens, but it takes no pointer events and the focus stays in the dialog. Reproduced in the browser. The same popup works in a Base UI `Dialog`. Migrate the modal overlays first, or at the same time.
- `SelectValue` shows the raw value when `items` is missing. TypeScript does not report it.
- After the first open, the options stay in the DOM when the select is closed. A test that counts `role="option"` must look at the visible ones.
- With the pointer, the first option is not highlighted on open.
- `code-navigator`: the trigger shows the key without the child count badge.

## Verify by hand

- Open with Enter, move with the arrows, type a letter, select, and look at the focus.
- Open a long list near the bottom of the window.
