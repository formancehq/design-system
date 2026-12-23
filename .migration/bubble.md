# bubble

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/bubble.tsx`: `BubbleContent` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `div`.
- `bubble-link-button` and `bubble-suggestions` examples, and the mdx page.
- Leftover scan is clean.

## Left alone

- The triggers in `bubble-popover` and `bubble-collapsible`: see the `popover` and `collapsible` reports.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `BubbleContent` now win over the classes of that element. Put the override in the `className` of `BubbleContent`.

## Verify by hand

- Click a suggestion, and look at its hover and focus styles.
