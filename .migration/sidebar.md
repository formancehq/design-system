# sidebar

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/sidebar.tsx`: `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarMenuButton`, `SidebarMenuAction` and `SidebarMenuSubButton` use `useRender` and `mergeProps`. `asChild` is now `render`.
- `SidebarMenuButton` with `tooltip`: the `TooltipTrigger` is the render target, as in the shadcn version.
- Open styles: `data-panel-open` and `data-popup-open` on the menu button, `aria-expanded` on the menu action.
- `components/side-navigation.tsx` and `sidebar-demo`.
- Leftover scan is clean.

## Left alone

- `data-state` on `Sidebar` is our own.
- `sidebar-menu-actions` and `sidebar-nested-items`: their `asChild` is on `DropdownMenuTrigger` and `CollapsibleTrigger`.

## Behavior changes

- `data-active` is now empty when active, and absent when not active. Before, it was `"true"` or `"false"`. A consumer selector `data-[active=true]` must become `data-active`.
- The button parts now have `type="button"` by default. Before, they submitted a form around them.
- `TooltipTrigger` does not put `disabled` on its element. We put it on the default button. With `tooltip` and a custom `render`, put `disabled` on the `render` element.
- If the `render` element is a component that uses `cn`, the sidebar classes now win over the classes of that element.

## Verify by hand

- Collapse the sidebar to icons, and hover a button with a tooltip.
- Open a menu action with `showOnHover`, move the pointer away, and check that the action stays visible.
- Look at the active row and its badge.
