# multi-select

2026-12-23. Rebuilt on the Base UI `Combobox`, at the explicit request of the user. Migrated, with a new API.

## Changed

- `registry/default/ui-fragments/multi-select.tsx`: `items` on the root replaces `MultiSelectItem`, `MultiSelectGroup` and `MultiSelectSeparator`. `creatable` moved from `MultiSelectContent` to `MultiSelect`.
- The hidden second render that collected the labels is gone.
- All the multi-select examples, `multi-select-demo.tsx` and `form-patterns-demo.tsx`.
- Leftover scan is clean.

## Left alone

- The overflow count of the badges.

## Behavior changes

- Do not put it in a modal RADIX overlay: the popup takes no pointer events there. It works in our `dialog`, `sheet` and `alert-dialog`, now on Base UI (checked in the browser). An app must move its overlays first, or at the same time.
- Inline mode: Escape in a closed input clears ALL the selected values. This is the default of Base UI.
- Inline mode: a selection made after a search closes the popup.
- The search matches the label, with no fuzzy ranking.

## Verify by hand

- Remove a badge with a click: the popup must not open.
- Inline mode: Backspace in the empty input removes the last value.
- Create a value in both modes.
