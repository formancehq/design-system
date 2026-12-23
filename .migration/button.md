# button

2026-12-23. Transformation engine (legacy `default` style, no golden pair). Migrated.

## Changed

- `registry/default/ui/button.tsx`: `@base-ui/react/button` in place of `Slot`. `asChild` is gone, `render` replaces it.
- `components/footer.tsx`, `app/page.tsx`, `registry/default/examples/code-snippet-playground.tsx`, `registry/default/examples/button-as-link.tsx` (was `button-as-child.tsx`): links use `cn(buttonVariants())` on the anchor.
- `registry/default/examples/chat-files.tsx`: the decorative icon is a `span` with `buttonVariants`.
- `cli/src/lib/ensure-fragment-deps.ts`: default version range for `@base-ui/react`.
- Leftover scan is clean.

## Left alone

- Radix triggers with `asChild` around a `Button` (dialog, sheet, popover, menus): they work with the new `Button`.

## Behavior changes

- `type` is `"button"` by default. A `Button` with no `type` does not submit its form anymore. No form in this repo relied on it.
- `render` with a link gives the link `role="button"`. Use `buttonVariants` on the link.

## Verify by hand

- Submit a form with the pointer and with Enter.
- Tab to a link that looks like a button: the screen reader announces a link.
