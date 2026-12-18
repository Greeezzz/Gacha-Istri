import { useState } from 'react'
import { BY_NAME } from '../data/characters'
import { TIERS } from '../data/tiers'

const pad = (n) => String(n).padStart(2, '0')

/**
 * One character. `locked` renders a silhouette slot for characters not yet pulled.
 * variant "result" is large and animated, "compact" is used in the collection.
 */
export default function CharacterCard({ name, tier, isNew = false, count, locked = false, variant = 'result', delay = 0 }) {
  const [failed, setFailed] = useState(false)
  const char = BY_NAME[name]
  const t = TIERS[tier]
  const compact = variant === 'compact'

  return (
    <figure
      className={`m-0 ${locked ? '' : 'animate-rise'}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      <div
        className={`relative aspect-square overflow-hidden bg-ink-2 ring-1 ${locked ? 'ring-line' : t.ring}`}
      >
        {locked ? (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center font-display text-4xl italic text-mute/60"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, rgb(var(--paper) / 0.05) 0 1px, transparent 1px 9px)',
            }}
          >
            ?
          </div>
        ) : failed ? (
          <div className="flex h-full w-full items-center justify-center bg-ink-3 font-display text-5xl text-mute">
            {name[0]}
          </div>
        ) : (
          <img
            src={char.image}
            alt={name}
            width="736"
            height="736"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}

        {!locked && (
          <>
            <span
              className={`absolute left-0 top-0 bg-ink/85 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-label ${t.text}`}
            >
              {tier}
            </span>
            {isNew && (
              <span className="absolute right-0 top-0 bg-paper px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-label text-ink">
                New
              </span>
            )}
            {count > 1 && (
              <span className="absolute bottom-0 right-0 bg-ink/85 px-2 py-1 font-mono text-[10px] font-medium tracking-label text-paper">
                ×{count}
              </span>
            )}
          </>
        )}
      </div>

      <figcaption className={compact ? 'mt-2' : 'mt-3'}>
        <p className="label !text-[10px]">
          No. {pad(char.no)}
          {!locked && <span className={`ml-2 ${t.text}`}>{'★'.repeat(t.stars)}</span>}
        </p>
        <p
          className={`mt-0.5 font-display leading-tight ${compact ? 'truncate text-sm' : 'text-lg'} ${
            locked ? 'text-mute' : 'text-paper'
          }`}
        >
          {locked ? 'Undiscovered' : name}
        </p>
      </figcaption>
    </figure>
  )
}
