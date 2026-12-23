# progress

2026-12-23. Transformation engine. Migrated.

## Changed

- `progress.tsx`: `Track > Indicator`. The primitive sets the width, so the manual translate is gone.
- New parts, as in shadcn: `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`.

## Left alone

- The indeterminate look, and `value` stays optional.

## Behavior changes

- `className` goes on the root, not on the track. To change the height, use `[&_[data-slot=progress-track]]:h-1`.
- `data-state` is now `data-indeterminate`, `data-progressing` or `data-complete`.
- `getValueLabel` is now `getAriaValueText`.

## Verify by hand

- Look at the indeterminate bar, also with reduced motion.
- Change the value, and look at the transition.
