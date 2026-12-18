// Full class strings on purpose: Tailwind only generates classes it can find literally in the source.
export const TIERS = {
  SSR: {
    word: 'Legendary',
    stars: 5,
    text: 'text-ssr',
    bg: 'bg-ssr',
    ring: 'ring-ssr shadow-[0_18px_50px_-18px_rgb(var(--tier-ssr)/0.55)]',
    line: 'bg-ssr',
  },
  SR: {
    word: 'Rare',
    stars: 4,
    text: 'text-sr',
    bg: 'bg-sr',
    ring: 'ring-sr/60',
    line: 'bg-sr',
  },
  R: {
    word: 'Standard',
    stars: 3,
    text: 'text-r',
    bg: 'bg-r',
    ring: 'ring-line',
    line: 'bg-r',
  },
}

export const TIER_ORDER = ['SSR', 'SR', 'R']
