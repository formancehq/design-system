# menubar

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/menubar.tsx`: `Menubar` is the only menubar primitive. The menus use our `dropdown-menu`, as in shadcn.
- `MenubarItem` and `MenubarSubTrigger` use `DropdownMenuItem` and `DropdownMenuSubTrigger`, as in shadcn. The checkbox and radio items use the `Menu` primitive directly.
- `inset` on the checkbox and radio items, as in shadcn. It does not change their look: they always have the left space.
- `registry.json`: it depends on `dropdown-menu`, not on `section-label`.
- Leftover scan is clean.

## Left alone

- The demo: it needs no change.

## Behavior changes

- `onSelect` on an item compiles, but it never fires. Use `onClick`.
- A label outside of a group throws at runtime. It is `aria-hidden`: do not put a link or a control in it.
- Escape in a submenu closes only the submenu. `closeParentOnEsc` on `MenubarSub` gives the old behavior.
- A click on a checkbox item or a radio item does not close the menu.
- `value`, `defaultValue` and `onValueChange` on `Menubar`, and `value` on `MenubarMenu`, are gone. Use `open` and `onOpenChange` on each `MenubarMenu`.
- The menubar is modal by default: the page does not scroll when a menu is open. Use `modal={false}` for the old behavior.
- The content fades out on close. Before, it had no exit animation.
- A long menu scrolls. Before, it was cut.
- The arrow keys also stop on disabled items.

## Verify by hand

- Open a menu, then move the pointer and the left and right arrows across the triggers.
- Look at the width and the border of the content.
