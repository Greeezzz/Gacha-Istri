import { useState } from 'react'
import { CATALOGUE } from '../data/characters'
import { TIER_ORDER, TIERS } from '../data/tiers'
import CharacterCard from './CharacterCard'

export default function Collection({ collection, onReset, busy }) {
  const [filter, setFilter] = useState('ALL')
  const [confirming, setConfirming] = useState(false)

  const owned = CATALOGUE.filter((c) => collection[c.name]).length
  const counts = Object.fromEntries(
    TIER_ORDER.map((t) => [
      t,
      {
        have: CATALOGUE.filter((c) => c.tier === t && collection[c.name]).length,
        total: CATALOGUE.filter((c) => c.tier === t).length,
      },
    ]),
  )
  const shown = CATALOGUE.filter((c) => filter === 'ALL' || c.tier === filter)

  return (
    <section aria-labelledby="collection-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <h2 id="collection-title" className="font-display text-3xl sm:text-4xl">
            <span className="label mr-3 align-middle">02</span>
            Collection
          </h2>
          <p className="font-display text-3xl leading-none">
            {owned}
            <span className="text-lg text-mute"> / {CATALOGUE.length}</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter by rarity" className="flex flex-wrap gap-2">
            {['ALL', ...TIER_ORDER].map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={`min-h-11 border px-4 font-mono text-xs uppercase tracking-label transition-colors ${
                    active ? 'border-paper bg-paper text-ink' : 'border-line text-paper hover:border-paper/60'
                  }`}
                >
                  {key}
                  {key !== 'ALL' && (
                    <span className={`ml-2 ${active ? 'text-ink/70' : TIERS[key].text}`}>
                      {counts[key].have}/{counts[key].total}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {!confirming ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              disabled={busy || owned === 0}
              className="min-h-11 px-2 font-mono text-xs uppercase tracking-label text-mute underline-offset-4 hover:text-danger hover:underline disabled:opacity-40 disabled:hover:text-mute disabled:hover:no-underline"
            >
              Reset progress
            </button>
          ) : (
            <div role="group" aria-label="Confirm reset" className="flex items-center gap-2">
              <span className="text-sm text-paper/80">Delete the whole collection and pity?</span>
              <button
                type="button"
                autoFocus
                onClick={() => setConfirming(false)}
                className="btn btn-ghost"
              >
                Keep
              </button>
              <button
                type="button"
                onClick={() => {
                  onReset()
                  setConfirming(false)
                }}
                className="btn border border-danger text-danger hover:bg-danger hover:text-ink"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {owned === 0 && (
          <p className="mt-8 font-display text-xl italic text-paper/80">
            Empty so far. Every character you pull fills a slot below.
          </p>
        )}

        <div className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {shown.map((c) => {
            const have = collection[c.name]
            return (
              <CharacterCard
                key={c.name}
                variant="compact"
                name={c.name}
                tier={c.tier}
                count={have?.count}
                locked={!have}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
