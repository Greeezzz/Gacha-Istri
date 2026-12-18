let ctx = null

function context() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function note(ac, { freq, start, length, type, peak, attack }) {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, ac.currentTime + start)
  gain.gain.setValueAtTime(0, ac.currentTime + start)
  gain.gain.linearRampToValueAtTime(peak, ac.currentTime + start + attack)
  gain.gain.exponentialRampToValueAtTime(0.01, ac.currentTime + start + length)
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(ac.currentTime + start)
  osc.stop(ac.currentTime + start + length)
}

const SOUNDS = {
  SSR: { notes: [261.63, 329.63, 392, 523.25, 659.25], gap: 0.15, length: 0.8, type: 'sawtooth', peak: 0.2, attack: 0.05 },
  SR: { notes: [523.25, 659.25, 783.99], gap: 0.1, length: 0.5, type: 'sine', peak: 0.2, attack: 0.02 },
  R: { notes: [440], gap: 0, length: 0.3, type: 'triangle', peak: 0.1, attack: 0.01 },
}

export function playSound(tier) {
  try {
    const ac = context()
    const s = SOUNDS[tier]
    if (!ac || !s) return
    s.notes.forEach((freq, i) =>
      note(ac, { freq, start: i * s.gap, length: s.length, type: s.type, peak: s.peak, attack: s.attack }),
    )
  } catch {
    /* audio is optional */
  }
}
