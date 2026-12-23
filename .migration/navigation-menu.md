# navigation-menu

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/navigation-menu.tsx`: the root renders `NavigationMenuPositioner` (`Portal > Positioner > Popup > Viewport`) after the list.
- `NavigationMenuViewport` and the `viewport` prop are gone. The root takes `align`.
- `NavigationMenuPositioner` is a new export.
- The content slides with `data-activation-direction`. The size and the position of the popup are CSS transitions.
- Leftover scan is clean.

## Left alone

- The demo: it needs no change.
- The look of the trigger and of the links.

## Behavior changes

- The popup aligns with the active trigger, not with the left edge of the menu, and it moves between the triggers.
- The popup is in a portal, and it flips or shifts near the edges of the window.
- There is no `viewport={false}` mode.
- `NavigationMenuIndicator` does not follow the active trigger. It is a static mark (`Icon`), as in shadcn, and it must be inside a `NavigationMenuItem`.
- `delayDuration` is now `delay`, and the default is 50 ms, not 200 ms. `skipDelayDuration` is gone, `closeDelay` is new.
- A click on a link does not close the menu. Use `closeOnClick` on the link.
- `onValueChange` gives `null`, not an empty string, when the menu closes.
- A disabled trigger keeps the focus: it has `aria-disabled` and `data-disabled`, not the `disabled` attribute.

## Verify by hand

- Move the pointer from one trigger to the other, and look at the slide, the size and the position.
- Move the pointer from a trigger to the popup slowly. The popup stays open.
- Open with Enter, go to the links with Tab, and close with Escape.
