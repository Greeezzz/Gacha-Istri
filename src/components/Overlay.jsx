import { useEffect, useRef } from 'react'
import { TIERS } from '../data/tiers'
import Icon from './Icon'

/** Full-screen beat before a 10x reveal. The colour tells you the best rarity before any card shows. */
export default function Overlay({ tier, onSkip, onCancel }) {
  const t = TIERS[tier]
  const skipRef = useRef(null)

  useEffect(() => {
    skipRef.current?.focus()
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Summoning"
      className="fixed inset-0 z-50 flex animate-fade flex-col items-center justify-center bg-ink px-6 text-center"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-line">
        <div className={`h-full w-1/3 animate-sweep ${t.line}`} />
      </div>

      <p className="label animate-breathe">Best pull in this batch</p>
      <p
        className={`mt-6 font-display text-[clamp(3.5rem,16vw,9rem)] font-black italic leading-none ${t.text}`}
      >
        {t.word}.
      </p>
      <p className={`mt-6 font-mono text-sm tracking-[0.4em] ${t.text}`} aria-hidden="true">
        {'★'.repeat(t.stars)}
      </p>

      <div className="mt-14 flex w-full max-w-xs gap-2">
        <button ref={skipRef} type="button" className="btn btn-primary flex-1" onClick={onSkip}>
          <Icon name="skip" size={14} />
          Skip
        </button>
        <button type="button" className="btn btn-ghost flex-1" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  )
}
