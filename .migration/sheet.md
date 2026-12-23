# sheet

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/sheet.tsx`: built on the Base UI `Dialog`. `Overlay` is now `Backdrop`, `Content` is now `Popup`.
- `SheetContent` has `showCloseButton` (default `true`) and `data-side`, as in shadcn.
- Sheet demo and example: `asChild` is now `render`.
- Leftover scan is clean.

## Left alone

- The slide animations: same classes and same durations as before, not the short shadcn transition.
- `sidebar.tsx` and `header.tsx`: their use of `Sheet` needs no change.

## Behavior changes

- Same as `dialog`.

## Verify by hand

- Open and close each side, and look at the exit animation.
- Open the mobile menu of the docs site, and the mobile sidebar.
