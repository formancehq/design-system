# tooltip

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/tooltip.tsx`: `Portal > Positioner > Popup`. `delayDuration` is now `delay`. `Tooltip` has no provider of its own, as in shadcn.
- `app/layout.tsx`: one `TooltipProvider` at the root.
- `registry/default/ui/sidebar.tsx`, `registry/default/ui-fragments/filter-builder/filter-parts.tsx`, `registry/default/ui-fragments/_ledger-schema/chart-of-accounts.tsx`, and the tooltip, chat and message examples: `asChild` is now `render`.
- Leftover scan is clean for `tooltip.tsx`.

## Left alone

- `sidebar.tsx` still imports the Radix `Slot` for its own `asChild` parts.

## Behavior changes

- The app needs a `TooltipProvider` at its root. Without it, a tooltip opens after 600 ms.
- `sideOffset` does not include the arrow anymore. The default is 8 to keep the same distance. A call site with its own `sideOffset` needs a check.

## Verify by hand

- Hover and focus a trigger on each side.
- Hover a disabled button in its `span`.
