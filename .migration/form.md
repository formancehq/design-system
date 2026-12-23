# form

2026-12-23. Transformation engine. Migrated.

## Changed

- `form.tsx`: `FormControl` uses `useRender`, and `FormLabel` is a native label.
- `form.mdx`: the new usage.

## Left alone

- `const Form: any`, which existed before.

## Behavior changes

- `<FormControl><Input /></FormControl>` is now `<FormControl render={<Input />} />`. With a child, the id and the ARIA attributes go on a `<div>`, and TypeScript does not report it.
- `FormControl` goes around a trigger: `<FormControl render={<SelectTrigger />}>`, and the same for `PopoverTrigger`. In the other direction, the id of the trigger replaces the id of the form, and the label does not work.

## Verify by hand

- Click a `FormLabel`, and submit an invalid form. No demo in the repo uses `FormControl`.
