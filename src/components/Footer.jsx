import Icon from './Icon'

const LINKS = [
  { label: 'WhatsApp', value: 'Greed · 083875095310', href: 'https://wa.me/6283875095310' },
  { label: 'Telegram', value: '@grreeedd1', href: 'https://t.me/grreeedd1' },
  { label: 'GitHub', value: 'Chelo / Greeezzz', href: 'https://github.com/Greeezzz' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="label">Colophon</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Want a character <span className="italic text-ssr">added?</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm text-paper/70">Send a name and I will add it to the pool.</p>
          </div>

          <ul className="m-0 list-none divide-y divide-line border-y border-line p-0">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-4 py-3 text-paper no-underline"
                >
                  <span className="label">{l.label}</span>
                  <span className="flex items-center gap-2 text-sm group-hover:text-ssr">
                    {l.value}
                    <Icon name="arrow" size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 space-y-1 font-mono text-[11px] uppercase tracking-label text-mute">
          <p>Made by Greed</p>
          <p>Gacha responsibly, RNG is not your friend</p>
          <p>Fan project, character art belongs to its creators</p>
        </div>
      </div>
    </footer>
  )
}
