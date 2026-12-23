# accordion

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/accordion.tsx`: `Content` is now `Panel`. The height is a CSS transition on `--accordion-panel-height`. The export `AccordionPrimitive` is gone.
- `registry/default/demos/accordion-demo.tsx`, `registry/default/examples/marker-accordion.tsx`: `type` and `collapsible` are gone.
- Leftover scan is clean.

## Left alone

- `collapsible`, still on Radix, and its `--radix-collapsible-content-height` keyframes.

## Behavior changes

- `value` and `defaultValue` are always arrays.
- A single accordion can always close its last item.
- The arrow keys do not move between the triggers.

## Verify by hand

- Open and close an item, and look at the height animation.
- Tab through the triggers.
