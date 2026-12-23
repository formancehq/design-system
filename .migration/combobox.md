# combobox

2026-12-23. Rebuilt on the Base UI `Combobox` (was `cmdk` in a Radix `Popover`), at the explicit request of the user. Migrated. See the blocker below.

## Changed

- `registry/default/ui/combobox.tsx`: same props for `Combobox`. New parts (`ComboboxContent`, `ComboboxSearch`, `ComboboxList`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxEmpty`), shared with `multi-select`.
- Leftover scan is clean.

## Left alone

- `command`, `command-menu`, `data-table-faceted-filter`, `filter-parts`: still on `cmdk`.

## Behavior changes

- BLOCKER in a modal Radix overlay: same as `select`.
- A click on the selected item does not clear the selection anymore.
- The search matches the label, not the value. Results keep their order: there is no fuzzy ranking.
- `shadcn/tailwind.css` defines `data-selected:` as `[data-selected="true"]`. Base UI sets an empty attribute. Use `data-[selected]:`.

## Verify by hand

- Open, type, select with Enter, and look at the focus.
- Type a text with no match.
