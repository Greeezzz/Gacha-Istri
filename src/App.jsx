import Collection from './components/Collection'
import Console from './components/Console'
import Footer from './components/Footer'
import Masthead from './components/Masthead'
import Overlay from './components/Overlay'
import Results from './components/Results'
import { useGacha } from './hooks/useGacha'

export default function App() {
  const g = useGacha()

  return (
    <div className="min-h-screen bg-ink text-paper">
      <a
        href="#results-title"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to results
      </a>

      <Masthead />
      <Console
        pity={g.pity}
        phase={g.phase}
        soundOn={g.soundOn}
        onSound={() => g.setSoundOn((v) => !v)}
        onRoll={g.roll}
        onSkip={g.skip}
        onCancel={g.cancel}
      />

      <main>
        <Results results={g.results} phase={g.phase} />
        <Collection collection={g.collection} onReset={g.reset} busy={g.busy} />
      </main>

      <Footer />

      {g.phase === 'pre' && <Overlay tier={g.preTier} onSkip={g.skip} onCancel={g.cancel} />}
    </div>
  )
}
