# dialog

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/dialog.tsx`: `Overlay` is now `Backdrop`, `Content` is now `Popup`. `size` and `showCloseButton` are the same.
- `registry/default/ui/command.tsx`: `CommandDialog` takes `children` as a node only, not a render function.
- `components/command-menu.tsx`: `onEscapeKeyDown` is now `onOpenChange` with the reason `escape-key`.
- Dialog demos and examples, `.design-sync/previews/Dialog.tsx`: `asChild` is now `render`.
- `showCloseButton` on `DialogFooter`, as in shadcn: it adds a Close button. The default is `false`.
- Leftover scan is clean.

## Left alone

- Our close button in `DialogContent`.

## Behavior changes

- `onEscapeKeyDown`, `onPointerDownOutside`, `onInteractOutside`, `onOpenAutoFocus` and `onCloseAutoFocus` are gone. Use the reason in `onOpenChange` with `eventDetails.cancel()`, and `initialFocus` / `finalFocus` on `DialogContent`.
- `modal={false}` now shows the dark backdrop. Radix did not render it. The `Open` story of `.design-sync/previews/Dialog.tsx` uses this case.
- A dialog inside a dialog does not get its own backdrop.
- On a touch screen, the focus goes to the dialog, not to its first field.

## Verify by hand

- Command menu: type, press Escape (the text clears), press Escape again (the menu closes).
- Open a `Select` inside a dialog and pick a value. This was the blocker in `select.md`.
- Open, press Tab, press Escape, and look at the focus.
