import { useEffect, useRef } from 'react'
import CharacterCard from './CharacterCard'

export default function Results({ results, phase }) {
  const ref = useRef(null)

  // When a pull starts and the results are still below the fold, bring them into view.
  useEffect(() => {
    if (phase !== 'loading' || !ref.current) return
    if (ref.current.getBoundingClientRect().top > window.innerHeight * 0.4) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ref.current.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
    }
  }, [phase])

  const loading = phase === 'loading'
  const waiting = phase === 'pre'
  const summary = results.length
    ? `${results.length} pulled: ${results.map((r) => `${r.name} (${r.tier})`).join(', ')}`
    : ''

  return (
    <section
      ref={ref}
      aria-labelledby="results-title"
      className="mx-auto max-w-6xl scroll-mt-28 px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
        <h2 id="results-title" className="font-display text-3xl sm:text-4xl">
          <span className="label mr-3 align-middle">01</span>
          Latest pull
        </h2>
        {results.length > 0 && <span className="label">{results.length} drawn</span>}
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {phase === 'idle' ? summary : ''}
      </div>

      <div className="mt-8">
        {(loading || waiting) && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 border border-dashed border-line">
            <p className="label animate-breathe">Summoning</p>
            <div className="h-[2px] w-40 overflow-hidden bg-line">
              <div className="h-full w-1/3 animate-sweep bg-paper" />
            </div>
          </div>
        )}

        {!loading && !waiting && results.length === 0 && (
          <div className="flex min-h-64 flex-col items-center justify-center border border-dashed border-line px-6 py-12 text-center">
            <p className="font-display text-2xl italic text-paper/80">Nothing drawn yet.</p>
            <p className="mt-2 max-w-sm text-sm text-mute">
              Use Pull ×1 for a single character, or Pull ×10 for a full batch.
            </p>
          </div>
        )}

        {!loading && !waiting && results.length > 0 && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
            {results.map((r, i) => (
              <CharacterCard key={`${r.name}-${i}`} name={r.name} tier={r.tier} isNew={r.isNew} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
