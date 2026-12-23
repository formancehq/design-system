# tabs

2026-12-23. Transformation engine. Migrated.

## Changed

- `tabs.tsx`: `Tab`, `Panel`, `data-active`.
- `mdx-components.tsx`: `TabsContent` with `keepMounted`. Base UI sets `hidden`.
- `api-snippet.tsx`, `ledger-schema.tsx`, `ledger-schema-editor.tsx`: `activateOnFocus`, so that the arrow keys change the tab as before.

## Left alone

- `nav-tabs` uses only `tabsListVariants`.

## Behavior changes

- Activation is manual: the arrow keys move the focus, and Enter or Space opens the tab. `activateOnFocus` on `TabsList` gives the old behavior.
- `activationMode` is gone, and `forceMount` is now `keepMounted`.
- A disabled tab can get the focus with the arrow keys.

## Verify by hand

- Move with the arrow keys, then press Enter.
- Open a docs page, and change between CLI and Manual.
