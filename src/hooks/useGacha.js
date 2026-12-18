import { useCallback, useEffect, useRef, useState } from 'react'
import { highestTier, pullOne } from '../lib/gacha'
import { playSound } from '../lib/sound'
import { load, remove, save } from '../lib/storage'

const LOADING_MS = 800
const PRE_REVEAL_MS = 2500
const REVEAL_STEP_MS = 1200

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Owns the whole pull flow: loading -> (pre-reveal) -> reveal.
 * phase: 'idle' | 'loading' | 'pre' | 'reveal'
 */
export function useGacha() {
  const [phase, setPhase] = useState('idle')
  const [preTier, setPreTier] = useState('R')
  const [results, setResults] = useState([])
  const [pity, setPity] = useState(() => load('pity', 0))
  const [collection, setCollection] = useState(() => load('collection', {}))
  const [soundOn, setSoundOn] = useState(() => load('sound', true))

  const runId = useRef(0)
  const skipRef = useRef(false)
  const pityRef = useRef(pity)
  const collectionRef = useRef(collection)
  const soundRef = useRef(soundOn)

  useEffect(() => {
    soundRef.current = soundOn
    save('sound', soundOn)
  }, [soundOn])

  // Stop any running animation if the component unmounts.
  useEffect(() => () => void (runId.current += 1), [])

  const busy = phase !== 'idle'

  /** Wait `ms`, but wake early when skipped. Returns false if this run was cancelled. */
  const wait = useCallback(async (id, ms) => {
    const end = Date.now() + ms
    while (Date.now() < end && !skipRef.current && runId.current === id) {
      await sleep(Math.min(50, Math.max(0, end - Date.now())))
    }
    return runId.current === id
  }, [])

  const commit = useCallback((pulls, nextPity) => {
    const next = { ...collectionRef.current }
    pulls.forEach(({ name, tier }) => {
      next[name] = { name, tier, count: (next[name]?.count ?? 0) + 1 }
    })
    collectionRef.current = next
    pityRef.current = nextPity
    setCollection(next)
    setPity(nextPity)
    save('collection', next)
    save('pity', nextPity)
  }, [])

  const roll = useCallback(
    async (times) => {
      if (phase !== 'idle') return
      const id = ++runId.current
      skipRef.current = false
      setResults([])
      setPhase('loading')

      if (!(await wait(id, LOADING_MS))) return

      // Decide the outcome up front; the animation is only presentation.
      const seen = new Set(Object.keys(collectionRef.current))
      let nextPity = pityRef.current
      const pulls = []
      for (let i = 0; i < times; i++) {
        const { pity: p, ...char } = pullOne(nextPity)
        nextPity = p
        pulls.push({ ...char, isNew: !seen.has(char.name) })
        seen.add(char.name)
      }

      if (times > 1) {
        const tier = highestTier(pulls)
        setPreTier(tier)
        setPhase('pre')
        if (soundRef.current) playSound(tier)
        if (!(await wait(id, PRE_REVEAL_MS))) return
      } else if (soundRef.current) {
        playSound(pulls[0].tier)
      }

      commit(pulls, nextPity)

      if (times === 1 || skipRef.current) {
        setResults(pulls)
        setPhase('idle')
        return
      }

      setPhase('reveal')
      for (let i = 0; i < pulls.length; i++) {
        setResults(pulls.slice(0, i + 1))
        if (i < pulls.length - 1) {
          if (!(await wait(id, REVEAL_STEP_MS))) return
          if (skipRef.current) {
            setResults(pulls)
            break
          }
        }
      }
      setPhase('idle')
    },
    [phase, wait, commit],
  )

  const skip = useCallback(() => {
    skipRef.current = true
  }, [])

  /** Abort before the result is committed. Nothing is spent or saved. */
  const cancel = useCallback(() => {
    runId.current += 1
    setPhase('idle')
    setResults([])
  }, [])

  const reset = useCallback(() => {
    runId.current += 1
    collectionRef.current = {}
    pityRef.current = 0
    setCollection({})
    setPity(0)
    setResults([])
    setPhase('idle')
    remove('collection')
    remove('pity')
  }, [])

  return {
    phase,
    busy,
    preTier,
    results,
    pity,
    collection,
    soundOn,
    setSoundOn,
    roll,
    skip,
    cancel,
    reset,
  }
}
