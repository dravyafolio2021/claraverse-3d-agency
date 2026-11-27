# Claraverse brand foundation

The new site uses the CORA brand system. Everything visual comes from tokens in `app/globals.css` (Tailwind v4 `@theme`), so a change there updates every page. Preview it all at **/brand** (not linked, not indexed).

## Colour

| Token | Hex | Use |
|---|---|---|
| `paper` | #F7F8F4 | Page background (Soft Paper) |
| `surface` | #FFFFFF | Cards, inputs |
| `ink` | #071009 | Text, primary buttons, dark panels (Night Ink) |
| `ink-2` | #0E1C10 | Raised surfaces on ink |
| `lime` | #CBFF65 | Accent and CTAs on dark (Signal Lime) |
| `leaf` | #80BF24 | Data, success, focus ring (Active Leaf) |
| `forest` | #244A1A | Eyebrows and links on light |
| `mint` | #EEF5E2 | Soft panels, chips |
| `sage` | #8E9A88 | Second phrase of two-tone headlines, meta |
| `muted` | #4F5B4B | Body copy on light |
| `subtle` | #AEB9AA | Body copy on ink |
| `line` / `line-strong` | #DFE5D9 / #C9D2C1 | Hairlines / input borders |

Use as Tailwind utilities: `bg-ink`, `text-lime`, `border-line`. For three.js, canvas or OG images use `lib/brand.ts`.

## Type

- Display: **Unbounded** (`font-display`), headings only, weight 600, tight tracking.
- Body: **Inter** (`font-sans`).
- Both are self-hosted from `@fontsource-variable/*`, so builds never fetch fonts from Google.
- Scale: `text-hero`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `text-eyebrow` (fluid `clamp()` sizes with line height and tracking built in).
- Two-tone headlines: `Built in 3D. <Muted>Run by agents.</Muted>`

## Shape, depth, motion

- Radius: `rounded-chip` (pills), `rounded-field` (inputs), `rounded-tile`, `rounded-card`, `rounded-panel` (sections). No sharp section edges: dark or mint bands are rounded panels.
- Shadow: `shadow-card`, `shadow-float`, `shadow-glow`.
- Easing: `ease-brand`. Motion respects `prefers-reduced-motion`.
- Layout: `Container` (1200px, `gutter` side padding with safe areas), `Section` (standard vertical rhythm; `panel` + `tone="ink" | "mint"` for rounded bands).

## Components (`components/brand`)

`Button` (primary, lime, outline, soft, ghost; `href` renders a link; `arrow` adds the brand arrow), `ArrowIcon`, `Container`, `Section`, `Eyebrow`, `Heading`, `Muted`, `Lead`, `Card`, `Chip`, `Stat`, `Wordmark`.

shadcn/ui components in `components/ui` read the same palette through the semantic variables (`--primary`, `--accent`, …).

## Migration note

The previous site's styles live in `app/legacy.css`, loaded in a cascade layer between Tailwind's base and utilities. Old pages keep working while they are rebuilt; once every page uses the new system, delete `legacy.css` and its import.
