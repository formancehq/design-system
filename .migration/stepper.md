# stepper

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/stepper.tsx`: all the parts use `useRender`. `asChild` is now `render`. `useRender` merges the refs.
- `StepperSeparator` and `StepperContent` use the `enabled` option in place of an early return.
- `StepperList`: a ref that nothing read is deleted.
- `stepper-demo`, `stepper-vertical` and the mdx page.
- Leftover scan is clean.

## Left alone

- The state, the keyboard logic and `data-state`, which is our own. The props are spread, not merged with `mergeProps`: our handlers already call the handler of the consumer, so a merge calls it two times.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of the stepper part now win over the classes of that element.

## Verify by hand

- Move with the arrow keys, Home and End, then use Previous and Next.
- Check that Previous is disabled on the first step, and Next on the last step.
