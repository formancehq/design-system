# aspect-ratio

2026-12-23. Transformation engine. Migrated.

## Changed

- `aspect-ratio.tsx`: a `<div>` with `--ratio`. No dependency.

## Left alone

- `ratio` stays optional, with the default `1`.

## Behavior changes

- The child is not in an absolute box. An image needs `size-full object-cover`, and a child taller than the ratio makes the box grow.

## Verify by hand

- Look at the demo: the child must fill the box.
