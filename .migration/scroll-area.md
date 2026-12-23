# scroll-area

2026-12-23. Transformation engine. Migrated.

## Changed

- `scroll-area.tsx`: `Scrollbar` and `Thumb`.

## Left alone

- The look of the scrollbar.

## Behavior changes

- The scrollbar shows all the time when the content overflows. Before, it showed on hover only.
- `type` and `scrollHideDelay` are gone.
- The viewport can scroll horizontally without a horizontal `ScrollBar`.
- The content has no `display: table` wrapper.

## Verify by hand

- Look at the vertical and horizontal demos, and drag the thumb.
