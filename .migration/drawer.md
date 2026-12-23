# drawer

2026-12-23. Hand migration from `vaul` (not Radix), at the explicit request of the user. Migrated.

## Changed

- `registry/default/ui/drawer.tsx`: `Viewport > Popup > Content`, transitions in place of the `vaul` animations. Structure of shadcn: nested drawers, `snapPoints`, `DrawerSwipeHandle`.
- `registry/default/demos/drawer-demo.tsx`, `registry/default/examples/marker-drawer.tsx`: `render`, and `direction` is now `swipeDirection`.
- `package.json`: `vaul` is removed.
- Leftover scan is clean.

## Left alone

- `sheet`: it uses the Base UI `Dialog`, not the `Drawer`. It has its own report.

## Behavior changes

- The handle shows only with `showSwipeHandle`. Before, a bottom drawer always had it.
- Long content scrolls inside the drawer. Before, the consumer had to add the scroll.
- The `data-vaul-*` attributes are gone. The hook is `data-swipe-direction`, and the box is `data-slot="drawer-popup"`.

## Verify by hand

- Swipe to close on a touch screen (not tested in this run).
- Open, press Escape, and look at the focus.
