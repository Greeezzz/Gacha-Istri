# Gacha Istri — Design

Direction: **editorial archive**. Near-black paper, one display serif, mono labels, hairline rules. Rarity is carried by type and a single accent colour per tier, not by gradients or emoji.

## Principles

1. **Type is the decoration.** No emoji, no gradient text, no glow orbs. Scale and contrast do the work.
2. **One loud thing at a time.** One primary button (`Pull ×10`), everything else is ghost or text.
3. **Rarity is information.** The colour of the best pull is shown before any card is revealed; SSR is the only tier with a glow.
4. **Honest states.** Loading, empty, locked, new and duplicate all have their own treatment.

## Tokens

Defined as space-separated RGB channels in `src/index.css`, exposed to Tailwind in `tailwind.config.js`.

| Token | Value | Use |
|---|---|---|
| `ink` | `#0B0B0C` | page background |
| `ink-2` | `#141416` | image slots, raised surface |
| `ink-3` | `#1E1E21` | fallback tile |
| `paper` | `#EDE8DD` | text, primary button |
| `mute` | `#8E8A80` | labels, secondary text (5.3:1 on `ink-2`) |
| `line` | `paper` at 14% | all hairlines and borders |
| `danger` | `#FF6B5E` | destructive confirm |
| `r` | `#8FA3B8` | Standard (R) |
| `sr` | `#B7A6FF` | Rare (SR) |
| `ssr` | `#F2B84B` | Legendary (SSR), also the brand accent |

All text colours pass WCAG AA on `ink`.

### Type

| Role | Font | Notes |
|---|---|---|
| Display | Playfair Display 400 / 700 / 900, italic for emphasis | masthead, section titles, names, numerals |
| Body / UI | Inter (variable) | paragraphs |
| Label | JetBrains Mono 400 / 500 | uppercase, `tracking-label` (0.16em), 10–11 px |

Fonts are self-hosted through `@fontsource`, so there is no third-party request.

Masthead size is fluid: `clamp(3.75rem, 17vw, 10.5rem)`.

### Spacing, shape, motion

- Tailwind 4 px scale. Page gutter `px-5` on mobile, `px-8` from `sm`. Max width `6xl`.
- Corners are square on purpose and borders are 1 px hairlines.
- Interactive targets are at least 44 px tall (`min-h-11`).
- Motion: `rise` 480 ms for cards, `fade` 240 ms for the overlay, `sweep` for the loading line. `prefers-reduced-motion` collapses all of them.
- Focus: 2 px `paper` outline with 3 px offset on every focusable element.

## Components

| Component | Responsibility |
|---|---|
| `Masthead` | title, intro, rate table |
| `Console` | sticky bar: pity, pull buttons, skip / cancel, sound |
| `Overlay` | full-screen rarity beat before a 10× reveal |
| `Results` | latest pull, live-region summary for screen readers |
| `CharacterCard` | result card, compact collection card, locked slot, image fallback |
| `Collection` | rarity filter, completion counter, confirmed reset |
| `Footer` | contact links |

Game logic lives outside the UI: `lib/gacha.js` (rates and pity), `hooks/useGacha.js` (flow, cancel, skip, persistence), `data/characters.js` (pool and images).

## Adding a character

1. Put a square image in `public/img/`.
2. Add `'Display Name': 'file.jpg'` to `FILES` in `src/data/characters.js`.
3. Add the same name to the right tier in `POOL`. Catalogue numbers follow that order (SSR, then SR, then R), so append at the end of a tier to keep existing numbers stable.
