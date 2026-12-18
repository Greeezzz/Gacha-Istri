import { PITY_LIMIT } from '../data/characters'
import Icon from './Icon'

function hint(pity) {
  if (pity >= 80) return 'Legendary is close'
  if (pity >= 60) return 'Getting there'
  return 'Keep pulling'
}

export default function Console({ pity, phase, soundOn, onSound, onRoll, onSkip, onCancel }) {
  const busy = phase !== 'idle'
  const beforeResult = phase === 'loading' || phase === 'pre'

  return (
    <div className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
        <div className="flex-1 sm:max-w-sm">
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">Pity</span>
            <span className="label !text-paper/70">{hint(pity)}</span>
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl leading-none text-paper">{pity}</span>
            <span className="font-mono text-xs text-mute">/ {PITY_LIMIT}</span>
          </div>
          <div
            role="progressbar"
            aria-label="Pity"
            aria-valuemin={0}
            aria-valuemax={PITY_LIMIT}
            aria-valuenow={pity}
            className="mt-2 h-[3px] w-full bg-line"
          >
            <div
              className="h-full bg-ssr transition-[width] duration-500"
              style={{ width: `${(pity / PITY_LIMIT) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex items-stretch gap-2">
          {!busy ? (
            <>
              <button type="button" className="btn btn-ghost flex-1 sm:flex-none" onClick={() => onRoll(1)}>
                Pull ×1
              </button>
              <button type="button" className="btn btn-primary flex-1 sm:flex-none" onClick={() => onRoll(10)}>
                Pull ×10
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-primary flex-1 sm:flex-none" onClick={onSkip}>
                <Icon name="skip" size={14} />
                Skip
              </button>
              {beforeResult && (
                <button type="button" className="btn btn-ghost flex-1 sm:flex-none" onClick={onCancel}>
                  Cancel
                </button>
              )}
            </>
          )}
          <button
            type="button"
            onClick={onSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Sound on' : 'Sound off'}
            title={soundOn ? 'Sound on' : 'Sound off'}
            className="btn btn-ghost !px-3"
          >
            <Icon name={soundOn ? 'volumeOn' : 'volumeOff'} />
          </button>
        </div>
      </div>
    </div>
  )
}
