# combobox

2026-12-23. Rebuilt on the Base UI `Combobox` (was `cmdk` in a Radix `Popover`), at the explicit request of the user. Migrated.

## Changed

- `registry/default/ui/combobox.tsx`: the parts of shadcn (`ComboboxInput`, `ComboboxTrigger`, `ComboboxContent`, `ComboboxChips`, ...). The old all-in-one component with `groups`, `label` and `placeholder` is gone.
- New examples: `combobox-popup.tsx`, `combobox-multiple.tsx`.
- Leftover scan is clean.

## Left alone

- `command`, `command-menu`, `data-table-faceted-filter`, `filter-parts`: still on `cmdk`.

## Behavior changes

- Do not put it in a modal RADIX overlay: the popup takes no pointer events there. It works in our `dialog`, `sheet` and `alert-dialog`, now on Base UI (checked in the browser). An app must move its overlays first, or at the same time.
- A click on the selected item does not clear the selection anymore.
- The search matches the label, not the value. Results keep their order: there is no fuzzy ranking.
- The check of the selected item is on the right, as in `select`.
- `shadcn/tailwind.css` defines `data-selected:` as `[data-selected="true"]`. Base UI sets an empty attribute. Use `data-[selected]:`.

## Verify by hand

- Open, type, select with Enter, and look at the focus.
- Type a text with no match.
