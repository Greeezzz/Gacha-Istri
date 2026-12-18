<div align="center">

# Gacha *Istri.*

**A small gacha simulator with an editorial look.**
Pull, collect, and fill the archive. Everything is saved in your browser.

[**Open the live site →**](https://Greeezzz.github.io/Gacha-Istri/)

![Gacha Istri](docs/hero.jpg)

</div>

---

## What it is

Gacha Istri is a front-end only gacha game. There is no server and no account. You pull from a pool of 32 characters, watch the reveal, and your collection and pity counter are stored in `localStorage`.

| Rarity | Rate | Characters |
|---|---|---|
| SSR (Legendary) | 1% | 8 |
| SR (Rare) | 9% | 12 |
| R (Standard) | 90% | 12 |

**Pity:** the 90th pull without an SSR is guaranteed to be one. The counter resets whenever an SSR drops.

## Features

- **Pull ×1 and ×10**, with a full-screen rarity reveal before a 10-pull and a card-by-card reveal after it
- **Skip** at any point, **Cancel** before the result is locked in (nothing is spent)
- **Collection** with all 32 slots numbered, silhouettes for undiscovered characters, duplicate counters, and a rarity filter
- **NEW** tag on first-time characters
- **Persistent** collection, pity and sound setting
- **Reset** behind a confirmation step
- **Sound** effects generated with the Web Audio API (no audio files), with a mute toggle
- **Accessible:** keyboard friendly, visible focus rings, 44 px touch targets, live-region summary of each pull, reduced-motion support
- **Responsive** from 320 px phones to wide desktops

<table>
  <tr>
    <td width="68%"><img src="docs/results.jpg" alt="A 10-pull result grid"></td>
    <td width="32%"><img src="docs/mobile.jpg" alt="Mobile layout"></td>
  </tr>
</table>

![Collection](docs/collection.jpg)

## Run it locally

```bash
git clone https://github.com/Greeezzz/Gacha-Istri.git
cd Gacha-Istri
npm install
npm run dev
```

Then open the URL Vite prints. The app is served under `/Gacha-Istri/` (see `base` in `vite.config.js`).

| Script | What it does |
|---|---|
| `npm run dev` | dev server with hot reload |
| `npm run build` | production build into `dist/` |
| `npm run preview` | serve the production build |
| `npm run lint` | ESLint |
| `npm run deploy` | build and publish `dist/` to the `gh-pages` branch |

## Project structure

```
src/
├── App.jsx                 page composition
├── hooks/useGacha.js       pull flow, skip / cancel, persistence
├── lib/
│   ├── gacha.js            rates and pity
│   ├── sound.js            Web Audio effects
│   └── storage.js          safe localStorage helpers
├── data/
│   ├── characters.js       pool, rates, image mapping
│   └── tiers.js            per-rarity styling
└── components/             Masthead, Console, Overlay, Results, Collection, CharacterCard, Footer
public/img/                 character images (square)
DESIGN.md                   design tokens and component notes
```

## Adding a character

1. Drop a square image into `public/img/`.
2. Add it to `FILES` and to the right tier in `POOL` inside `src/data/characters.js`.

Details are in [DESIGN.md](DESIGN.md#adding-a-character).

## Design

Near-black paper, a Playfair Display serif, JetBrains Mono labels, hairline rules, and one accent colour per rarity. No emoji, no gradients. Tokens, type scale and motion rules are documented in [DESIGN.md](DESIGN.md).

## Built with

React 19 · Vite 7 · Tailwind CSS 3 · `@fontsource` (Playfair Display, Inter, JetBrains Mono)

## Credits

Made by **Greed** ([@Greeezzz](https://github.com/Greeezzz)). Want a character added? Message on [Telegram](https://t.me/grreeedd1) or [WhatsApp](https://wa.me/6283875095310).

This is a non-commercial fan project. All character artwork belongs to its original creators and rights holders.
