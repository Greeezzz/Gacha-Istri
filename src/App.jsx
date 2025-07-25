import { useState, useRef } from 'react'
import './App.css'

// Gambar karakter (simulasi URL dari public folder / CDN)
const characterImages = {
  'Shorekeeper': `${import.meta.env.BASE_URL}img/shorekeeper.jpg`,
  'Zani': `${import.meta.env.BASE_URL}img/zani.jpg`,
  'Citlali': `${import.meta.env.BASE_URL}img/citlali.jpeg`,
  'Kurumi Tokisaki': `${import.meta.env.BASE_URL}img/kurumi.jpeg`,
  'Mikasa Ackerman': `${import.meta.env.BASE_URL}img/mikasa.jpeg`,
  'Asuna Yuuki': `${import.meta.env.BASE_URL}img/asuna.jpeg`,
  'Kurisu Makise': `${import.meta.env.BASE_URL}img/kurisu.jpeg`,
  'Mai Sakurajima': `${import.meta.env.BASE_URL}img/mai.jpeg`,
  'Violet Evergarden': `${import.meta.env.BASE_URL}img/violet.jpeg`,
  'Megumin': `${import.meta.env.BASE_URL}img/megumin.jpeg`,
  'Rem': `${import.meta.env.BASE_URL}img/rem.jpeg`,
  'Hu Tao': `${import.meta.env.BASE_URL}img/hu-tao.jpeg`,
  'Sakura Haruno': `${import.meta.env.BASE_URL}img/sakura.jpeg`,
  'Ochaco Uraraka': `${import.meta.env.BASE_URL}img/uraraka.jpeg`,
  'Momo Yaoyorozu': `${import.meta.env.BASE_URL}img/momo.jpeg`,
  'Nico Yazawa': `${import.meta.env.BASE_URL}img/nico.jpeg`,
  'Yui Hirasawa': `${import.meta.env.BASE_URL}img/yui.jpeg`,
  'Rikka Takanashi': `${import.meta.env.BASE_URL}img/rikka.jpeg`,
  'Kagome Higurashi': `${import.meta.env.BASE_URL}img/kagome.jpeg`,
  'Taiga Aisaka': `${import.meta.env.BASE_URL}img/taiga.jpeg`,
  'Chitoge Kirisaki': `${import.meta.env.BASE_URL}img/chitoge.jpeg`,
  'Ryo Yamada': `${import.meta.env.BASE_URL}img/ryo.jpeg`,
  'Alya' : `${import.meta.env.BASE_URL}img/alya.jpeg`,
  'Yuki': `${import.meta.env.BASE_URL}img/yuki.jpeg`,
  'Herta' : `${import.meta.env.BASE_URL}img/herta.jpeg`,
  'Madoka Yuzuhara': `${import.meta.env.BASE_URL}img/madoka.jpeg`,
  'Reze' : `${import.meta.env.BASE_URL}img/reze.jpg`,
  'Makima' : `${import.meta.env.BASE_URL}img/makima.jpg`,
  'Quanxi': `${import.meta.env.BASE_URL}img/quanxi.jpeg`,
  'Power': `${import.meta.env.BASE_URL}img/power.jpeg`,
  'Chisato Nikishigi': `${import.meta.env.BASE_URL}img/chisato.jpeg`,
  'Elaina' : `${import.meta.env.BASE_URL}img/elaina.jpeg`,
  'Takina Inoue': `${import.meta.env.BASE_URL}img/takina.jpeg`,
}

const characters = {
  SSR: ['Shorekeeper', 'Zani', 'Citlali', 'Kurumi Tokisaki', 'Yuki', 'Makima', 'Reze', 'Chisato Nikishigi'],
  SR: ['Mikasa Ackerman', 'Asuna Yuuki', 'Kurisu Makise',
    'Mai Sakurajima', 'Violet Evergarden', 'Megumin', 'Rem', 'Herta', 'Elaina', 'Takina Inoue', 'Quanxi', 'Madoka Yuzuhara'
  ],
  R: [
    'Sakura Haruno', 'Ochaco Uraraka', 'Momo Yaoyorozu', 'Nico Yazawa',
    'Yui Hirasawa', 'Rikka Takanashi', 'Kagome Higurashi',
    'Taiga Aisaka', 'Chitoge Kirisaki', 'Ryo Yamada', 'Hu Tao', 'Power'
  ],
}

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Audio functions using Web Audio API
const playSound = (type) => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    
    if (type === 'SSR') {
      // Epic SSR sound - ascending notes with reverb effect
      const frequencies = [261.63, 329.63, 392.00, 523.25, 659.25] // C, E, G, C5, E5
      frequencies.forEach((freq, i) => {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.15)
        oscillator.type = 'sawtooth'
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + i * 0.15)
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + i * 0.15 + 0.05)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.15 + 0.8)
        
        oscillator.start(audioContext.currentTime + i * 0.15)
        oscillator.stop(audioContext.currentTime + i * 0.15 + 0.8)
      })
    } else if (type === 'SR') {
      // Purple/magical SR sound - mystical chimes
      const frequencies = [523.25, 659.25, 783.99] // C5, E5, G5
      frequencies.forEach((freq, i) => {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1)
        oscillator.type = 'sine'
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + i * 0.1)
        gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + i * 0.1 + 0.02)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.5)
        
        oscillator.start(audioContext.currentTime + i * 0.1)
        oscillator.stop(audioContext.currentTime + i * 0.1 + 0.5)
      })
    } else {
      // Simple R sound - single note
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.setValueAtTime(440, audioContext.currentTime) // A4
      oscillator.type = 'triangle'
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
    }
  } catch {
    // Fallback jika Web Audio API ga support
    console.log('Audio not supported')
  }
}

function App() {
  const [results, setResults] = useState([])
  const [collection, setCollection] = useState(() => {
    const saved = localStorage.getItem('collection')
    return saved ? JSON.parse(saved) : {}
  })
  const [pity, setPity] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isRevealing, setIsRevealing] = useState(false)
  const [revealedCount, setRevealedCount] = useState(0)
  const [skipped, setSkipped] = useState(false)
  const [showPreReveal, setShowPreReveal] = useState(false)
  const [pullRarity, setPullRarity] = useState('R')
  
  // Add cancellation ref
  const cancelRef = useRef(false)
  const skipRef = useRef(false) // Tambah ini

  const handleRoll = async (times = 1) => {
  // Reset flags
  cancelRef.current = false
  skipRef.current = false
  
  setIsAnimating(true)
  setIsRevealing(true)
  setRevealedCount(0)
  setResults([])
  setShowPreReveal(false)
  
  // Loading delay dengan cancel check
  const loadingDelay = 800
  const startTime = Date.now()
  while (Date.now() - startTime < loadingDelay) {
    await new Promise(resolve => setTimeout(resolve, 100))
    if (cancelRef.current) {
      setIsAnimating(false)
      setIsRevealing(false)
      return
    }
  }

  // Generate pulled characters
  const pulled = []
  let currentPity = pity

  for (let i = 0; i < times; i++) {
    let charObj

    if (currentPity >= 89) {
      charObj = { tier: 'SSR', name: getRandom(characters.SSR) }
      currentPity = 0
    } else {
      const roll = Math.random() * 100
      if (roll < 1) {
        charObj = { tier: 'SSR', name: getRandom(characters.SSR) }
        currentPity = 0
      } else if (roll < 10) {
        charObj = { tier: 'SR', name: getRandom(characters.SR) }
        currentPity += 1
      } else {
        charObj = { tier: 'R', name: getRandom(characters.R) }
        currentPity += 1
      }
    }
    pulled.push(charObj)
  }

  // Check cancellation
  if (cancelRef.current) {
    setIsAnimating(false)
    setIsRevealing(false)
    return
  }

  // Pre-reveal phase untuk multi-pull
  if (times > 1) {
    const highestRarity = pulled.some(c => c.tier === 'SSR') ? 'SSR' : 
                         pulled.some(c => c.tier === 'SR') ? 'SR' : 'R'
    setPullRarity(highestRarity)
    setShowPreReveal(true)
    playSound(highestRarity)

    // Pre-reveal animation dengan skip check
    for (let i = 0; i < 25; i++) {
      if (cancelRef.current || skipRef.current) break
      await new Promise(resolve => setTimeout(resolve, 100))
    }

    setShowPreReveal(false)
  } else {
    // Single pull langsung play sound
    playSound(pulled[0].tier)
  }

  // Check cancellation lagi
  if (cancelRef.current) {
    setIsAnimating(false)
    setIsRevealing(false)
    return
  }

  setPity(currentPity)
  saveCollection(pulled)
  setIsAnimating(false)

  // Jika di-skip atau single pull, langsung tampilkan semua
  if (skipRef.current || times === 1) {
    setResults(pulled)
    setRevealedCount(pulled.length)
    setIsRevealing(false)
    skipRef.current = false
    return
  }

  // Reveal karakter satu per satu dengan skip check
  for (let i = 0; i < pulled.length; i++) {
    if (cancelRef.current) break
    
    setResults(prev => [...prev, pulled[i]])
    setRevealedCount(i + 1)
    
    // Delay antar karakter dengan skip check
    if (i < pulled.length - 1) {
      const startTime = Date.now()
      while (Date.now() - startTime < 1200) {
        await new Promise(resolve => setTimeout(resolve, 100))
        if (cancelRef.current || skipRef.current) break
      }
      
      if (skipRef.current) {
        // Skip sisa karakter
        setResults(pulled)
        setRevealedCount(pulled.length)
        break
      }
    }
  }

  setIsRevealing(false)
  skipRef.current = false
}

const handleSkip = () => {
  skipRef.current = true
}

const cancelAllAnimations = () => {
  cancelRef.current = true
  skipRef.current = false
  setIsAnimating(false)
  setIsRevealing(false)
  setShowPreReveal(false)
  setResults([])
}

  const resetGame = () => {
    // Cancel any ongoing animations first
    cancelAllAnimations()
    
    setCollection({})
    setPity(0)
    setResults([])
    localStorage.removeItem('collection')
  }

  const saveCollection = (pulled) => {
    const newCollection = { ...collection }

    pulled.forEach(({ name, tier }) => {
      if (newCollection[name]) {
        newCollection[name].count += 1
      } else {
        newCollection[name] = { name, tier, count: 1 }
      }
    })

    setCollection(newCollection)
    localStorage.setItem('collection', JSON.stringify(newCollection))
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
    {/* Animated Background Elements - Mobile Optimized */}
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Floating particles - Reduced for mobile */}
      {[...Array(window.innerWidth < 768 ? 20 : 50)].map((_, i) => (
        <div
          key={i}
          className="absolute opacity-20 animate-float text-sm sm:text-base"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        >
          ✨
        </div>
      ))}
      
      {/* Gradient orbs - Mobile responsive */}
      <div className="absolute top-10 left-10 sm:top-20 sm:left-20 w-32 h-32 sm:w-72 sm:h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 sm:bottom-20 sm:right-20 w-40 h-40 sm:w-96 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 w-24 h-24 sm:w-64 sm:h-64 bg-yellow-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
    </div>

    {/* Header - Mobile Responsive */}
    <div className="relative overflow-hidden border-b border-purple-500/20">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-purple-600/10 backdrop-blur-sm"></div>
      <div className="relative z-10 text-center py-8 sm:py-16 px-4">
        <div className="mb-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse drop-shadow-2xl leading-tight">
            ✨ GACHA LEGENDS ✨
          </h1>
          <div className="flex justify-center items-center gap-2 sm:gap-4 mb-4">
            <div className="h-1 w-12 sm:w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
            <span className="text-xl sm:text-2xl">🎮</span>
            <div className="h-1 w-12 sm:w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
          </div>
        </div>
        <p className="text-lg sm:text-xl text-gray-300 mb-4 font-medium px-4">Summon legendary waifus and build your ultimate collection!</p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-400 px-4">
          <span className="flex items-center gap-2"><span className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 rounded-full"></span>SSR: 1%</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></span>SR: 9%</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></span>R: 90%</span>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 sm:pb-16">
      {/* Pity Counter - Mobile Responsive */}
      <div className="text-center my-8 sm:my-12">
        <div className="inline-block relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
          <div className="relative bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 backdrop-blur-md border border-purple-500/30 p-1 rounded-3xl">
            <div className="bg-slate-900/80 backdrop-blur-sm px-4 sm:px-8 py-4 sm:py-6 rounded-2xl">
              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3">
                <span className="text-lg sm:text-2xl">⭐</span>
                <p className="text-lg sm:text-xl font-bold">
                  Pity: <span className="text-yellow-400 text-xl sm:text-2xl">{pity}</span> / 90
                </p>
                <span className="text-lg sm:text-2xl">⭐</span>
              </div>
              <div className="w-64 sm:w-80 bg-gray-800/50 rounded-full h-3 sm:h-4 mx-auto border border-gray-600/50 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 h-full rounded-full transition-all duration-500 relative overflow-hidden"
                  style={{ width: `${(pity / 90) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {pity >= 80 ? '🔥 SSR Guaranteed Soon!' : pity >= 60 ? '⚡ Getting Close!' : '💫 Keep Summoning!'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons - Mobile Responsive */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8 sm:mb-12 px-4 sm:px-0">
        <button
          className="group relative bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl hover:scale-105 sm:hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-yellow-500/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden w-full sm:w-auto"
          onClick={() => handleRoll(1)}
          disabled={isAnimating || isRevealing}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative flex items-center justify-center gap-3">
            <span className="text-xl sm:text-2xl">🎲</span>
            <span>Single Pull</span>
          </div>
        </button>

        <button
          className="group relative bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl hover:scale-105 sm:hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden w-full sm:w-auto"
          onClick={() => handleRoll(10)}
          disabled={isAnimating || isRevealing}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative flex items-center justify-center gap-3">
            <span className="text-xl sm:text-2xl">💎</span>
            <span>10x Pull</span>
            <span className="text-xs sm:text-sm bg-yellow-400 text-black px-2 py-1 rounded-full">+1 BONUS</span>
          </div>
        </button>

        {/* Mobile-specific button layout */}
        <div className="flex gap-2 sm:gap-4">
          {(isRevealing || showPreReveal) && (
            <button
              className="group relative bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-sm sm:text-lg hover:scale-105 transform transition-all duration-200 shadow-xl hover:shadow-green-500/50 flex-1 sm:flex-none"
              onClick={handleSkip}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg sm:text-xl">⚡</span>
                <span className="hidden sm:inline">Skip Animation</span>
                <span className="sm:hidden">Skip</span>
              </div>
            </button>
          )}

          {(isAnimating || isRevealing || showPreReveal) && (
            <button
              className="group relative bg-gradient-to-r from-gray-700 to-gray-800 text-white px-4 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-sm sm:text-lg hover:scale-105 transform transition-all duration-200 shadow-xl hover:shadow-gray-500/50 flex-1 sm:flex-none"
              onClick={cancelAllAnimations}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg sm:text-xl">🛑</span>
                <span className="hidden sm:inline">Cancel</span>
                <span className="sm:hidden">Stop</span>
              </div>
            </button>
          )}

          <button
            className="group relative bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-sm sm:text-lg hover:scale-105 transform transition-all duration-200 shadow-xl hover:shadow-red-500/50 flex-1 sm:flex-none"
            onClick={resetGame}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl">🔄</span>
              <span className="hidden sm:inline">Reset All</span>
              <span className="sm:hidden">Reset</span>
            </div>
          </button>
        </div>
      </div>

      {/* Pull Results - Mobile Responsive */}
      <div className="mb-12 sm:mb-16">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
            🎊 SUMMONING RESULTS 🎊
          </h2>
          <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-yellow-400 to-purple-600 mx-auto rounded-full"></div>
        </div>
        
        {/* Pre-Reveal Crystal Animation - Mobile Responsive */}
        {showPreReveal && (
          <div className="text-center py-12 sm:py-20 relative">
            <div className="relative">
              {/* Enhanced background particles for SSR - Mobile optimized */}
              {pullRarity === 'SSR' && (
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(window.innerWidth < 768 ? 15 : 30)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute animate-ping text-lg sm:text-2xl"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${1 + Math.random() * 2}s`
                      }}
                    >
                      ⭐
                    </div>
                  ))}
                  {/* Screen shake effect */}
                  <div className="fixed inset-0 pointer-events-none z-50">
                    <div className="absolute inset-0 bg-yellow-400/5 animate-pulse"></div>
                  </div>
                </div>
              )}

              {/* Enhanced Crystal/Door - Mobile responsive */}
              <div className={`inline-block relative ${
                pullRarity === 'SSR' 
                  ? 'animate-pulse' 
                  : pullRarity === 'SR' 
                  ? 'animate-bounce' 
                  : 'animate-spin'
              }`}>
                <div className="absolute inset-0 blur-2xl opacity-50">
                  <div className={`w-24 h-24 sm:w-40 sm:h-40 rounded-full ${
                    pullRarity === 'SSR'
                      ? 'bg-gradient-to-r from-yellow-400 to-red-500'
                      : pullRarity === 'SR'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                  }`}></div>
                </div>
                
                <div className={`relative w-24 h-24 sm:w-40 sm:h-40 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center text-4xl sm:text-7xl overflow-hidden border-2 sm:border-4 ${
                  pullRarity === 'SSR'
                    ? 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 shadow-2xl shadow-yellow-500/50 border-yellow-300'
                    : pullRarity === 'SR'
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 shadow-2xl shadow-purple-500/50 border-purple-300'
                    : 'bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 shadow-2xl shadow-blue-500/50 border-blue-300'
                }`}>
                  {/* Enhanced shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 animate-shimmer"></div>
                  
                  {/* Crystal icon */}
                  <span className="relative z-10 drop-shadow-2xl">
                    {pullRarity === 'SSR' ? '💎' : pullRarity === 'SR' ? '🔮' : '💠'}
                  </span>
                </div>
              </div>

              {/* Enhanced pull rarity text - Mobile responsive */}
              <div className="mt-4 sm:mt-6 px-4">
                <p className={`text-2xl sm:text-4xl font-black mb-2 sm:mb-3 ${
                  pullRarity === 'SSR'
                    ? 'text-yellow-400 animate-pulse drop-shadow-glow'
                    : pullRarity === 'SR'
                    ? 'text-purple-400 drop-shadow-lg'
                    : 'text-blue-400 drop-shadow-lg'
                }`}>
                  {pullRarity === 'SSR' 
                    ? '🌟 LEGENDARY! 🌟' 
                    : pullRarity === 'SR' 
                    ? '💜 RARE! 💜' 
                    : '💙 STANDARD 💙'
                  }
                </p>
                <p className="text-sm sm:text-lg text-gray-300 font-medium">
                  {pullRarity === 'SSR' 
                    ? 'Ultra rare waifus incoming...' 
                    : pullRarity === 'SR' 
                    ? 'Rare characters detected...' 
                    : 'Common characters incoming...'
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {isAnimating && !showPreReveal && (
          <div className="text-center py-12 sm:py-16">
            <div className="relative inline-block">
              <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 w-16 h-16 sm:w-20 sm:h-20"></div>
              <div className="animate-spin rounded-full h-16 w-16 sm:h-20 sm:w-20 border-4 border-purple-500 border-t-transparent"></div>
            </div>
            <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-gray-300 font-medium">✨ Summoning your waifus... ✨</p>
          </div>
        )}

        {!isAnimating && results.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6 lg:gap-8">
            {results.map((char, idx) => (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl transform hover:scale-105 transition-all duration-500 border-2 ${
                  char.tier === 'SSR'
                    ? 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-yellow-500/50 border-yellow-300 hover:shadow-yellow-500/70'
                    : char.tier === 'SR'
                    ? 'bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 shadow-purple-500/50 border-purple-300 hover:shadow-purple-500/70'
                    : 'bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 shadow-blue-500/50 border-blue-300 hover:shadow-blue-500/70'
                }`}
              >
                <div className="aspect-square relative">
                  <img
                    src={characterImages[char.name] || '/img/placeholder.png'}
                    alt={char.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  
                  {/* Enhanced tier badge - Mobile responsive */}
                  <div className={`absolute top-2 sm:top-3 right-2 sm:right-3 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black shadow-lg ${
                    char.tier === 'SSR' ? 'bg-yellow-500 text-black border-2 border-yellow-300' :
                    char.tier === 'SR' ? 'bg-purple-600 text-white border-2 border-purple-400' : 
                    'bg-blue-600 text-white border-2 border-blue-400'
                  }`}>
                    {char.tier}
                  </div>

                  {/* Rarity stars - Mobile responsive */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex gap-1">
                    {[...Array(char.tier === 'SSR' ? 5 : char.tier === 'SR' ? 4 : 3)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xs sm:text-sm drop-shadow-lg">⭐</span>
                    ))}
                  </div>
                </div>
                
                <div className="p-3 sm:p-5 text-center bg-black/40 backdrop-blur-sm">
                  <p className="font-black text-white text-xs sm:text-base leading-tight">{char.name}</p>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl ${
                    char.tier === 'SSR' ? 'shadow-[0_0_30px_rgba(251,191,36,0.5)]' :
                    char.tier === 'SR' ? 'shadow-[0_0_30px_rgba(168,85,247,0.5)]' :
                    'shadow-[0_0_30px_rgba(59,130,246,0.5)]'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Collection - Mobile Responsive */}
      <div>
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
            📚 WAIFU COLLECTION 📚
          </h2>
          <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full mb-3"></div>
          <p className="text-sm sm:text-lg text-gray-400">
            {Object.keys(collection).length} Unique Characters Collected
          </p>
        </div>
        
        {Object.keys(collection).length === 0 ? (
          <div className="text-center py-12 sm:py-20 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl sm:rounded-3xl border border-slate-700/50 backdrop-blur-sm mx-4 sm:mx-0">
            <div className="text-4xl sm:text-6xl mb-4">😢</div>
            <p className="text-xl sm:text-2xl text-gray-400 font-medium">No waifus yet!</p>
            <p className="text-sm sm:text-lg text-gray-500 mt-2">Start summoning to build your collection!</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-3 sm:gap-4 lg:gap-6">
            {Object.values(collection)
              .sort((a, b) => {
                const tierOrder = { SSR: 3, SR: 2, R: 1 }
                return tierOrder[b.tier] - tierOrder[a.tier]
              })
              .map((char) => (
              <div
                key={char.name}
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 transition-all duration-300 transform hover:scale-110 shadow-lg sm:shadow-xl hover:shadow-2xl border border-slate-600/50 hover:border-slate-500"
              >
                <div className="aspect-square relative">
                  <img
                    src={characterImages[char.name] || '/img/placeholder.png'}
                    alt={char.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  
                  {/* Enhanced count badge - Mobile responsive */}
                  <div className="absolute top-1 sm:top-2 right-1 sm:right-2 bg-gradient-to-r from-black/90 to-gray-900/90 text-white px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-bold border border-gray-600 shadow-lg">
                    x{char.count}
                  </div>
                  
                  {/* Enhanced tier indicator - Mobile responsive */}
                  <div className={`absolute bottom-1 sm:bottom-2 left-1 sm:left-2 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow-lg ${
                    char.tier === 'SSR' ? 'bg-yellow-400' :
                    char.tier === 'SR' ? 'bg-purple-500' : 'bg-blue-500'
                  }`}></div>

                  {/* Rarity stars - Mobile responsive */}
                  <div className="absolute top-1 sm:top-2 left-1 sm:left-2 flex gap-0.5 sm:gap-1">
                    {[...Array(char.tier === 'SSR' ? 3 : char.tier === 'SR' ? 2 : 1)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xs drop-shadow-lg">⭐</span>
                    ))}
                  </div>
                </div>
                
                <div className="p-2 sm:p-3 text-center">
                  <p className="font-bold text-white text-xs leading-tight truncate mb-1">{char.name}</p>
                  <p className={`text-xs font-bold ${
                    char.tier === 'SSR' ? 'text-yellow-400' :
                    char.tier === 'SR' ? 'text-purple-400' : 'text-blue-400'
                  }`}>{char.tier}</p>
                </div>

                {/* Hover glow - Mobile responsive */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className={`absolute inset-0 rounded-xl sm:rounded-2xl ${
                    char.tier === 'SSR' ? 'shadow-[0_0_20px_rgba(251,191,36,0.3)]' :
                    char.tier === 'SR' ? 'shadow-[0_0_20px_rgba(168,85,247,0.3)]' :
                    'shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Footer - Mobile Responsive */}
      <div className="mt-12 sm:mt-20">
        <div className="text-center">
          <div className="inline-block relative w-full max-w-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl blur-xl opacity-30 animate-pulse"></div>
            <div className="relative bg-gradient-to-r from-pink-600/10 via-purple-600/10 to-pink-600/10 backdrop-blur-md border border-pink-500/30 p-1 rounded-2xl sm:rounded-3xl mx-4 sm:mx-auto">
              <div className="bg-slate-900/80 backdrop-blur-sm px-4 sm:px-8 py-6 sm:py-8 rounded-xl sm:rounded-2xl">
                
                {/* Request Text - Mobile responsive */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 sm:mb-3">
                    💌 Want More Waifus? 💌
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-lg font-medium">
                    Hit me up to add your favorite characters!
                  </p>
                </div>

                {/* Contact Info - Mobile responsive */}
                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/6283875095310"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 bg-green-500/10 rounded-xl sm:rounded-2xl border border-green-500/30 hover:bg-green-500/20 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30"
                  >
                    <span className="text-xl sm:text-2xl">📱</span>
                    <div className="text-left">
                      <p className="text-xs sm:text-sm text-gray-400 font-medium">WhatsApp</p>
                      <p className="text-green-400 font-bold text-sm sm:text-lg">Greed - 083875095310</p>
                    </div>
                    <span className="text-xs sm:text-sm text-gray-400 opacity-75 group-hover:opacity-100">↗</span>
                  </a>

                  {/* Telegram */}
                  <a
                    href="https://t.me/grreeedd1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-500/10 rounded-xl sm:rounded-2xl border border-blue-500/30 hover:bg-blue-500/20 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/30"
                  >
                    <span className="text-xl sm:text-2xl">✈️</span>
                    <div className="text-left">
                      <p className="text-xs sm:text-sm text-gray-400 font-medium">Telegram</p>
                      <p className="text-blue-400 font-bold text-sm sm:text-lg">Grace - @grreeedd1</p>
                    </div>
                    <span className="text-xs sm:text-sm text-gray-400 opacity-75 group-hover:opacity-100">↗</span>
                  </a>
                </div>

                {/* GitHub Link - Mobile responsive */}
                <div className="border-t border-gray-700/50 pt-4 sm:pt-6">
                  <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">Check out the source code:</p>
                  <a
                    href="https://github.com/Greeezzz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-lg sm:rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-gray-500/30 text-sm sm:text-base"
                  >
                    <span className="text-lg sm:text-xl">⭐</span>
                    <span>GitHub - Chelo</span>
                    <span className="text-xs sm:text-sm opacity-75 group-hover:opacity-100">↗</span>
                  </a>
                </div>

                {/* Divider - Mobile responsive */}
                <div className="flex items-center gap-2 sm:gap-4 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-700/50">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
                  <span className="text-lg sm:text-2xl">🎮</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
                </div>

                {/* Footer Text - Mobile responsive */}
                <div className="mt-4 sm:mt-6">
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Made with 💜 by <span className="text-purple-400 font-semibold">Greed</span>
                  </p>
                  <p className="text-gray-600 text-xs mt-1">
                    Gacha responsibly • RNG is not your friend
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default App
