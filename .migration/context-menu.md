# context-menu

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/context-menu.tsx`: `Portal > Positioner > Popup`, `GroupLabel`, `SubmenuRoot`, `SubmenuTrigger`, and one indicator for each item type.
- `ContextMenuSubContent` uses `ContextMenuContent`, and has its own portal.
- `ContextMenuContent` takes `side`, `sideOffset`, `align` and `alignOffset`. The defaults are the ones of shadcn: `right`, `0`, `start`, `4`.
- Leftover scan is clean.

## Left alone

- The demo: it needs no change.
- The left space of the checkbox and radio items. They have the `inset` prop of shadcn, but it does not change their look.

## Behavior changes

- `onSelect` on an item compiles, but it never fires. Use `onClick`.
- A label outside of a group throws at runtime.
- A click on a checkbox item or a radio item does not close the menu.
- `modal` on the root and `disabled` on the trigger are gone.
- The trigger is a `div`, not a `span`, and its text cannot be selected.
- The arrow keys loop, and they also stop on disabled items.

## Verify by hand

- Right-click in the area, and near the right and bottom edges of the window.
- Long press on a touch screen.
- Open a submenu, and look at its position.
