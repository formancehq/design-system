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

## Alignment with shadcn

The parts, their order, their props and their types follow the `base-nova` files of shadcn. These differences are deliberate:

- Our variants, sizes and default values. Our icons, and our close button in `dialog` and `sheet`.
- `chart`, `toggle-group`: memoized context, and `ChartTooltipLabel` as a component (react-doctor).
- `carousel`: no `setApi` (react-doctor).
- `calendar`: `DayButton` keeps a stable identity, so a render does not remount the days.
- `sheet`, `scroll-area`, `sidebar`: the side classes are conditional, not `data-[side=...]`, so that a `className` can replace them.
- `pagination`: a link with `buttonVariants`, not a `Button` that renders a link, because `Button` adds `role="button"`.
- `command`: the header of `CommandDialog` is in `DialogContent`.
- `context-menu`: no `select-none` on the trigger, as before the migration. Its text is often a value to copy.
- `popover`: `PopoverContent` also forwards `anchor` and `collisionPadding`.
- `toggle-group`: generic, so that `onValueChange` gives the type of `value`.
- `sidebar`: the skeleton has a fixed `width`, not a random one, because of hydration.

## API changes that TypeScript reports

- `SonnerToaster` is now `Toaster`.
- `ResizablePanelGroup`: `orientation` and `id` replace `direction` and `autoSaveId`.
- `popover` does not export its variants or `PopoverTriggerProps`.
- `lib/compose-refs.ts` left the registry. Delete your copy, and its `exports` entry in `package.json`.

## Behavior changes that TypeScript does not report

- `CommandDialog` does not add `Command`: put `<Command>` around its children. Without it, `cmdk` throws.
- Server components: a trigger loses its content when `render` gets a component without `'use client'`, for example `<TooltipTrigger render={<Button />}>Save</TooltipTrigger>`. The component arrives rendered, and its empty children replace the content of the trigger. Put `'use client'` in the file that writes the trigger. `Button` cannot have it, because server components call `buttonVariants()`.
- `Badge` is a `span`, not a `div`.
- `SidebarProvider` does not add a `TooltipProvider`.
- `Button`: `type` is `"button"` by default. A submit button needs `type="submit"`.
- `Select`: without `items`, the trigger shows the value, not the label.
- All controls: `undefined` at the first render makes the control uncontrolled for good, so `form.reset()` does not show. Use `value={field.value ?? null}` for `Select`, `Combobox`, `RadioGroup` and `Tabs`, `?? []` for `ToggleGroup` and `Accordion`, and `checked={field.value ?? false}` for `Checkbox` and `Switch`.
- `Select`, `Checkbox`, `Switch`, `RadioGroupItem`: a hidden input follows the control. As the last child of a `space-y-*` block, the control gets an extra margin. Use `flex flex-col gap-*`.
- `Dialog`: a `finalFocus` that returns `document.body` moves the focus to the first focusable element of the page.
- Menu items: `onSelect` never fires. Use `onClick`.
- Menus: a checkbox or radio item does not close the menu (`closeOnClick`), and Escape in a submenu closes only the submenu (`closeParentOnEsc`).
- `AlertDialogAction` does not close the dialog.
- `FormControl`: `<FormControl render={<Input />} />`. With a child, the id goes on a `div`. It goes around `PopoverTrigger` and `SelectTrigger`, not in them.
- `PopoverTrigger` keeps its own height over the `size` of the rendered `Button`, as before with `asChild`. Do not copy a smaller `size` to it during a migration: the trigger shrinks.
- Menu labels outside a group throw at runtime. They are `aria-hidden`: do not put a link or a control in them.
- Tabs: the arrow keys do not change the tab without `activateOnFocus`. A kept-mounted inactive panel is `hidden` and `inert`. Do not set `data-active` yourself.
- Tooltips open after 600 ms without a `TooltipProvider` at the root. A screen reader does not read them: see `tooltip.md`.
- Classes with `data-[state=...]` and `--radix-*` do nothing.

## Checks in the consumer

- Typecheck with `--incremental false`. With `incremental: true`, TypeScript 7 used a stale `tsconfig.tsbuildinfo` in a consumer, and hid most of the 776 errors.
- Tests of tooltips: hover, or focus with the keyboard. A focus after a mouse click does not open them.
- Tests of popups: wait for the popup to leave the DOM. It can still be there just after it closes.

## Checks

- Typecheck, tests, docs check, knip, format and production build.
- Screenshots of 43 component pages, compared with `main`.
- All component, fragment and AI element pages opened, with no new console error.
