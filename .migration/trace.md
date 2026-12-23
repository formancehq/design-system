# trace

2026-12-23. Transformation engine. Migrated.

## Changed

- `trace.tsx`: uses the Base UI `Collapsible`. The height is a CSS transition.
- `trace.mdx`: `forceMount` is now `keepMounted`.

## Left alone

- The chevron uses `aria-expanded`, which Base UI also sets.

## Behavior changes

- `TraceCollapsibleContent` takes `keepMounted` in place of `forceMount`. Its `className` must be a string.

## Verify by hand

- Open a row while it streams: the panel must grow with the text.
