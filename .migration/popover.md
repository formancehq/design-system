# popover

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/popover.tsx`: `Portal > Positioner > Popup`. `PopoverContent` forwards `align`, `alignOffset`, `side`, `sideOffset`, `anchor` and `collisionPadding`.
- `PopoverAnchor` is removed. Use `anchor` on `PopoverContent`.
- New parts, as in shadcn: `PopoverHeader`, `PopoverTitle`, `PopoverDescription`.
- `filter-parts.tsx` (`SuggestedInput`): `anchor`, `initialFocus={false}`, `finalFocus={false}`, and `onOpenChange` with the reason.
- All call sites: `asChild` is now `render`, and the classes of the `Button` are now on `PopoverTrigger`.
- `--radix-popover-content-available-width` is now `--available-width`.
- Leftover scan is clean.

## Left alone

- `size` and `padding`, and the classes of the trigger.

## Behavior changes

- Class order: with `render`, the classes of `PopoverTrigger` win over the classes of the rendered element. With `asChild`, the child won. `render={<Button className="justify-start" />}` has no effect: put the class on `PopoverTrigger`.
- The height is not a change: with `asChild` too, the `size` of `PopoverTrigger` (default `md`, 32px) won over the `size` of the `Button`. Do not copy a smaller `size` to the trigger during a migration: it shrinks.
- Popovers stay 5px from the edge of the window. Before, 0. Use `collisionPadding` to change it.
- `SuggestedInput`: Tab in the input closes the offers in `onKeyDown`. Without this, the focus guards of Base UI catch the Tab.
- `SuggestedInput`: when the focus is on an offer and the window loses the focus, the offers stay open.

## Verify by hand

- `SuggestedInput`: type, click in the input (the offers stay), ArrowDown, pick, Tab, Shift+Tab, Escape. Do it also inside the Filters popover.
- `SuggestedInput` with no offer: no empty box.
- Date pickers: the trigger text is on the left.
