# breadcrumb

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/breadcrumb.tsx`: `BreadcrumbLink` uses `useRender` and `mergeProps`. `asChild` is now `render`. The default tag is still `a`.
- `components/breadcrumbs.tsx`: `render={<Link href />}`.
- Leftover scan is clean.

## Left alone

- All classes, and the parts without `asChild`.

## Behavior changes

- If the `render` element is a component that uses `cn`, the classes of `BreadcrumbLink` now win over the classes of that element. Put the override in the `className` of `BreadcrumbLink`.

## Verify by hand

- Click a breadcrumb link on a docs page. The page must not reload.
