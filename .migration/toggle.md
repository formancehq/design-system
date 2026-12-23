# toggle

2026-12-23. Transformation engine. Migrated.

## Changed

- `toggle.tsx`: `data-[state=on]` is now `data-pressed`.

## Left alone

- Our sizes and variants.

## Behavior changes

- `data-state` is gone. Use `data-pressed` or `aria-pressed`.

## Verify by hand

- Press and release a toggle, and look at hover.
