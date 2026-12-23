# alert-dialog

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/alert-dialog.tsx`: `Overlay` is now `Backdrop`, `Content` is now `Popup`, `Cancel` is now `Close`.
- `AlertDialogAction` is a `Button`. `AlertDialogAction` and `AlertDialogCancel` take `variant` and `size`.
- The demo and the example control `open`, and close in the `onClick` of the action.
- Leftover scan is clean.

## Left alone

- `AlertConfirm`: same props, same toast logic.
- The look of the default size. `AlertDialogMedia` and `size` (`sm` or `default`) on `AlertDialogContent` are there, as in shadcn.

## Behavior changes

- `AlertDialogAction` does NOT close the dialog anymore. TypeScript does not report it. Each call site must close the dialog in `onClick`.
- The first focusable element gets the focus on open. Radix gave it to `Cancel`. It is the same when `Cancel` comes first.

## Verify by hand

- Open, and check that `Cancel` has the focus.
- Click outside: the dialog stays open.
- Click the action: the dialog closes.
