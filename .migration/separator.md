# separator

2026-12-23. Transformation engine. Migrated.

## Changed

- `separator.tsx`: `Separator`. No call site used `decorative`.

## Left alone

- `SeparatorVertical`, a plain SVG.
- A vertical separator keeps `h-full`. shadcn uses `self-stretch`.

## Behavior changes

- `decorative` is gone. The separator always has the role `separator`, so screen readers can announce it. Before, it was hidden by default.

## Verify by hand

- Look at a vertical separator in the data table filter.
