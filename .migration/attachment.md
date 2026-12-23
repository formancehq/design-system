# attachment

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/attachment.tsx`: `AttachmentTrigger` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `button`.
- `attachment-content-only`, `attachment-image` and `chat-files` examples: the link is in `render` and keeps its `aria-label`.
- Leftover scan is clean.

## Left alone

- The `DialogTrigger` in `attachment-trigger`: see the `dialog` report. The `data-state` of `Attachment` is our own.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `AttachmentTrigger` now win over the classes of that element. Put the override in the `className` of `AttachmentTrigger`.

## Verify by hand

- Click the card of an attachment with a link, and the button that opens the dialog in `attachment-trigger`.
