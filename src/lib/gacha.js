import { POOL, PITY_LIMIT, RATES } from '../data/characters'

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

/**
 * One pull. `pity` is the number of pulls since the last SSR.
 * The 90th pull in a row without an SSR is guaranteed to be one.
 */
export function pullOne(pity) {
  if (pity >= PITY_LIMIT - 1) return { tier: 'SSR', name: pick(POOL.SSR), pity: 0 }

  const roll = Math.random() * 100
  if (roll < RATES.SSR) return { tier: 'SSR', name: pick(POOL.SSR), pity: 0 }
  if (roll < RATES.SSR + RATES.SR) return { tier: 'SR', name: pick(POOL.SR), pity: pity + 1 }
  return { tier: 'R', name: pick(POOL.R), pity: pity + 1 }
}

export const highestTier = (pulls) =>
  pulls.some((p) => p.tier === 'SSR') ? 'SSR' : pulls.some((p) => p.tier === 'SR') ? 'SR' : 'R'
