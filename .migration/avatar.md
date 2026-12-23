# avatar

2026-12-23. Transformation engine. Migrated.

## Changed

- `avatar.tsx`: same parts, and three new ones as in shadcn: `AvatarBadge`, `AvatarGroup` and `AvatarGroupCount`.
- `size` on `Avatar`: `sm`, `default` or `lg`. The default is `default`.

## Left alone

- The border of the avatar.

## Behavior changes

- `delayMs` on `AvatarFallback` is now `delay`.

## Verify by hand

- Look at an avatar with an image, and with a broken image.
