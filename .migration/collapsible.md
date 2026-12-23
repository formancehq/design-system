# collapsible

2026-12-23. Transformation engine. Migrated.

## Changed

- `collapsible.tsx`: `Content` is now `Panel`.
- `trace.tsx`, `sidebar-nested-items.tsx`: the height is a CSS transition on `--collapsible-panel-height`.
- `collapsible-demo`, `file-tree-demo`, `bubble-collapsible`, `file-tree.mdx`: `asChild` is now `render`.
- `ledger-schema.tsx`: the chevron uses `data-panel-open`.
- The `collapsible-down` and `collapsible-up` keyframes use the new variable in `app/globals.css`, the CLI template, the base item script and `registry.json`.

## Left alone

- The utility names `animate-collapsible-down` and `animate-collapsible-up`.
- `chart-of-accounts.tsx` has no state classes and no animation.

## Behavior changes

- `forceMount` is now `keepMounted`. Base UI sets `hidden` on a closed panel, so a `forceMount` animation with custom CSS must change.
- Apps must update the keyframes in their CSS. With the old variable, `animate-collapsible-*` does not animate the height.

## Verify by hand

- Open and close a trace row, also while its text streams.
- Open and close a nested trace, and a sidebar module.
