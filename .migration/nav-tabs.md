# nav-tabs

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/nav-tabs.tsx`: `NavTabs` and `NavTab` use `useRender` and `mergeProps`. `asChild` is now `render`. `NavTabsProps` and `NavTabProps` are now types.
- No call site used `asChild`.
- `registry.json`: `lucide-react` was missing from the dependencies.
- Leftover scan is clean.

## Left alone

- `role="tablist"` and `role="tab"`, also on a link. The tabs have no arrow keys and no `aria-selected`, so a `nav` with links and `aria-current` is more correct. This needs a decision.

## Behavior changes

- `NavTab` now has `type="button"` by default. Before, it submitted a form around it.
- `render` works on `NavTab`: the label and the loader go in the link. Before, `asChild` replaced the link with the inner `div`.

## Verify by hand

- Render a `NavTab` as a Next `Link`, and click it.
