import { CATALOGUE, PITY_LIMIT, RATES } from '../data/characters'
import { TIERS, TIER_ORDER } from '../data/tiers'

export default function Masthead() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8 sm:pb-14">
        <div className="label flex items-center justify-between">
          <span>Summon Archive</span>
          <span>Vol. 01</span>
        </div>

        <h1 className="mt-10 font-display text-[clamp(3.75rem,17vw,10.5rem)] font-black leading-[0.84] tracking-tight sm:mt-14">
          Gacha
          <br />
          <span className="font-normal italic text-ssr">Istri.</span>
        </h1>

        <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-[1.2fr_1fr] sm:items-end">
          <p className="max-w-md text-base leading-relaxed text-paper/80">
            Pull from a pool of {CATALOGUE.length} characters. Rates stay fixed, and the {PITY_LIMIT}th pull without a
            legendary is guaranteed to be one. Everything you collect is kept in this browser.
          </p>

          <dl className="grid grid-cols-3 border-l border-line">
            {[...TIER_ORDER].reverse().map((tier) => (
              <div key={tier} className="border-r border-line px-4 py-1">
                <dt className={`font-mono text-[11px] font-medium uppercase tracking-label ${TIERS[tier].text}`}>
                  {tier}
                </dt>
                <dd className="mt-1 font-display text-3xl leading-none">
                  {RATES[tier]}
                  <span className="text-lg text-mute">%</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  )
}
