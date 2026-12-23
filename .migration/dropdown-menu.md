# dropdown-menu

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/dropdown-menu.tsx`: the primitive is now `Menu`. `Portal > Positioner > Popup`, `GroupLabel`, `SubmenuRoot`, `SubmenuTrigger`, `CheckboxItemIndicator`, `RadioItemIndicator`.
- `DropdownMenuSubContent` uses `DropdownMenuContent`, and has its own portal.
- All call sites: `asChild` is now `render`. The `onSelect` of the items in `filter-parts.tsx` is now `onClick`.
- All labels are in a `DropdownMenuGroup` or a `DropdownMenuRadioGroup`.
- `data-table-view-options.tsx`, and the model selector and prompt input demos: `closeOnClick` on the checkbox and radio items, so that a choice closes the menu as before.
- `data-table-column-header.tsx`, `data-table-row-actions.tsx`: `data-popup-open:` for the open trigger.
- `filter-parts.tsx`: the `children` of `FilterAddMenu` is one React element.
- Leftover scan is clean.

## Left alone

- `onSelect` of `CommandItem` and `Calendar`.

## Behavior changes

- `onSelect` on an item compiles, but it never fires. Use `onClick`. To keep the menu open, use `closeOnClick={false}`, not `preventDefault()`.
- A label outside of a group throws at runtime. It is `aria-hidden`: do not put a link or a control in it.
- A click on a checkbox item or a radio item does not close the menu. Use `closeOnClick` for the old behavior.
- Escape in a submenu closes only the submenu. `closeParentOnEsc` on `DropdownMenuSub` gives the old behavior.
- The arrow keys go from the last item to the first one.
- The arrow keys also stop on disabled items.
- `onCloseAutoFocus`, `onEscapeKeyDown` and `onInteractOutside` are gone: use `finalFocus` on the content, or the details of `onOpenChange` on the root.
- `textValue` on an item is now `label`.
- Positioner props other than `side`, `sideOffset`, `align` and `alignOffset` (for example `collisionPadding`) are not available on the content.

## Verify by hand

- Open with Enter, move with the arrows, type a letter, select, and look at the focus.
- Submenu: open with the pointer and with the right arrow, close with the left arrow.
- Filter builder: hover a disabled field in Add filter, and look at its tooltip.
- Copy page: open a link with a click and with Enter. One tab opens.
