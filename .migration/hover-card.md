# hover-card

2026-12-23. Transformation engine. Migrated.

## Changed

- `registry/default/ui/hover-card.tsx`: built on the Base UI `PreviewCard`. The `HoverCard*` names are the same.
- `openDelay` on `HoverCard` is now `delay` on `HoverCardTrigger`. `closeDelay` moves to `HoverCardTrigger` too.
- Context, inline citation, hover card and message scroller examples: `render`, and the delays on the trigger.
- Leftover scan is clean.

## Left alone

- `alignOffset` stays at 0. shadcn uses 4.

## Behavior changes

- The default open delay is 600 ms. Before, 700 ms.
- Cards stay 5px from the edge of the window. Before, 0.

## Verify by hand

- Hover the trigger, then move the pointer into the card: it stays open.
- Focus the trigger with Tab: the card opens.
