# project

2026-12-23. The whole design system is on Base UI. No wrapper remains on Radix.

## Changed

- `package.json`: `@base-ui/react` in place of `radix-ui` and `vaul`.
- `components.json`: the `@base` registry in place of `@radix`.
- `cli/src/lib/ensure-fragment-deps.ts`, `cli/src/templates/globals.css`: Base UI version range and height variable.
- One report per component in this directory.

## Left alone

- `cmdk`, `sonner`, `input-otp`, `react-day-picker`, `recharts`: not Radix. `cmdk` still installs a few `@radix-ui` packages.
- `components.json` keeps the `default` style. The shadcn CLI reads it as Radix, so `shadcn add` can bring Radix code. Use `@base/<component>`.

## Behavior changes that TypeScript does not report

- `Button`: `type` is `"button"` by default. A submit button needs `type="submit"`.
- `Select`: without `items`, the trigger shows the value, not the label.
- Menu items: `onSelect` never fires. Use `onClick`.
- `AlertDialogAction` does not close the dialog.
- `FormControl`: `<FormControl render={<Input />} />`. With a child, the id goes on a `div`.
- Menu labels outside a group throw at runtime.
- Tooltips open after 600 ms without a `TooltipProvider` at the root.
- Classes with `data-[state=...]` and `--radix-*` do nothing.

## Checks

- Typecheck, tests, docs check, knip, format and production build.
- Screenshots of 43 component pages, compared with `main`.
- All component, fragment and AI element pages opened, with no new console error.
