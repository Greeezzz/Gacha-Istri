const PATHS = {
  skip: 'M5 5l8 7-8 7V5zm10 0h3v14h-3V5z',
  close: 'M6 6l12 12M18 6L6 18',
  volumeOn: 'M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2-3.7v7.4a4.5 4.5 0 002-3.7z',
  volumeOff: 'M4 9v6h4l5 4V5L8 9H4zm13-1l5 8m0-8l-5 8',
  arrow: 'M7 17L17 7M9 7h8v8',
}

const STROKE = new Set(['close', 'volumeOff', 'arrow'])

export default function Icon({ name, size = 18, className = '' }) {
  const stroke = STROKE.has(name)
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
      fill={stroke ? 'none' : 'currentColor'}
      stroke={stroke ? 'currentColor' : 'none'}
      strokeWidth={stroke ? 1.8 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
