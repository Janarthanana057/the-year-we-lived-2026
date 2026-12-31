import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, X, Zap, BookOpen } from 'lucide-react'
import { months } from './data'
import './movie-responsive.css'

// Fast mode gives each scene a short cinematic beat.
// Review mode stays on each scene until the viewer moves manually.
const FAST_SECONDS_PER_SCENE = 3.5

const characterPairs = [
  ['🧑🏻', '🤖'], ['🧑🏽‍🤝‍🧑🏻', '💌'], ['🧑🏻‍💻', '🫠'], ['👩🏽‍🚀', '🤖'],
  ['🎓', '🧑🏻'], ['⚽', '🧤'], ['😂', '📱'], ['🇮🇳', '🕊️'],
  ['🧑🏻', '💸'], ['👨‍👩‍👧‍👦', '🪔'], ['🧑🏻', '🫂'], ['🕺', '🎆'],
]
const sceneProps = ['🌅', '💌', '📚', '🚀', '✨', '⚽', '📱', '🇮🇳', '💼', '🪔', '🍂', '🎆']

function App() {
  const [started, setStarted] = useState(false)
  const [momentIndex, setMomentIndex] = useState(0)
  const [mode, setMode] = useState('fast') // 'fast' | 'review'
  const [playing, setPlaying] = useState(true)

  const moments = useMemo(
    () => months.flatMap((month, monthIndex) =>
      month.cards.map((card, cardIndex) => ({ month, monthIndex, card, cardIndex }))
    ),
    []
  )

  const finalPage = momentIndex >= moments.length
  const safeIndex = Math.min(momentIndex, Math.max(0, moments.length - 1))
  const current = moments[safeIndex]
  const { month, monthIndex, card } = current
  const [leftCharacter, rightCharacter] = characterPairs[monthIndex % characterPairs.length]

  useEffect(() => {
    document.title = started && !finalPage
      ? `${month.name} — The Year We Lived`
      : 'The Year We Lived — 2026 → 2027'
  }, [started, finalPage, month?.name])

  useEffect(() => {
    if (!started || finalPage || mode !== 'fast' || !playing) return
    const timer = window.setTimeout(() => {
      setMomentIndex(index => Math.min(index + 1, moments.length))
    }, FAST_SECONDS_PER_SCENE * 1000)
    return () => window.clearTimeout(timer)
  }, [started, finalPage, mode, playing, momentIndex, moments.length])

  useEffect(() => {
    if (finalPage) setPlaying(false)
  }, [finalPage])

  const begin = selectedMode => {
    setMode(selectedMode)
    setMomentIndex(0)
    setStarted(true)
    setPlaying(selectedMode === 'fast')
  }

  const replay = () => {
    setMomentIndex(0)
    setStarted(true)
    setPlaying(mode === 'fast')
  }

  const goNext = () => {
    setMomentIndex(index => Math.min(index + 1, moments.length))
    if (mode === 'fast') setPlaying(true)
  }

  const goPrevious = () => {
    setMomentIndex(index => Math.max(index - 1, 0))
    if (mode === 'fast') setPlaying(true)
  }

  const changeMode = nextMode => {
    setMode(nextMode)
    setPlaying(nextMode === 'fast')
  }

  const progress = Math.min(100, (momentIndex / moments.length) * 100)

  return (
    <main className="movie-app">
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.section key="landing" className="movie-landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="landing-stars">✦　✧　✦　✧　✦</div>
            <p className="movie-eyebrow">A CARTOON TIME CAPSULE</p>
            <h1>THE YEAR<br /><em>WE LIVED.</em></h1>
            <div className="landing-years">2026 <span>→</span> 2027</div>
            <p className="landing-copy">12 months. 365 days. A million emotions.<br />One little story about all of us.</p>
            <div className="mode-choice">
              <button className="movie-start" onClick={() => begin('fast')}><Zap size={17}/> FAST MOVIE</button>
              <button className="movie-secondary" onClick={() => begin('review')}><BookOpen size={17}/> REVIEW MODE</button>
            </div>
            <p className="mode-hint">FAST: plays automatically · REVIEW: move through scenes yourself</p>
            <p className="landing-foot">FUNNY · EMOTIONAL · CINEMATIC · 12 CHAPTERS</p>
          </motion.section>
        ) : finalPage ? (
          <motion.section key="ending" className="movie-ending" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="ending-fireworks" aria-hidden="true">🎆　✨　🎇　✨　🎆</div>
            <p className="movie-eyebrow">THE FINAL SCENE</p>
            <h1>GOODBYE,<br /><em>2026.</em></h1>
            <p className="ending-message">Some memories made us laugh.<br />Some moments made us stronger.<br />And somehow, we made it here.</p>
            <div className="hello-2027">HELLO, 2027! 🎉</div>
            <p className="ending-message ending-quote">2026 wasn't perfect, but we learned, adapted, laughed, struggled and kept moving forward.</p>
            <div className="movie-buttons">
              <button className="movie-start" onClick={replay}><RotateCcw size={17}/> WATCH AGAIN</button>
              <button className="movie-secondary" onClick={() => { setStarted(false); setMomentIndex(0) }}>BACK TO START</button>
            </div>
          </motion.section>
        ) : (
          <motion.section key="movie" className="movie-screen" style={{ '--chapter-color': month.color }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <header className="movie-topbar">
              <span>THE YEAR WE LIVED <small>2026 / 2027</small></span>
              <div className="topbar-actions">
                <button className={`mode-chip ${mode === 'fast' ? 'selected' : ''}`} onClick={() => changeMode('fast')} title="Automatic fast playback"><Zap size={13}/> FAST</button>
                <button className={`mode-chip ${mode === 'review' ? 'selected' : ''}`} onClick={() => changeMode('review')} title="Manual review"><BookOpen size={13}/> REVIEW</button>
                <button className="movie-close" onClick={() => { setStarted(false); setMomentIndex(0) }} aria-label="Exit journey"><X size={19}/></button>
              </div>
            </header>
            <div className="movie-progress"><div style={{ width: `${progress}%` }} /></div>
            <div className="movie-chapter">
              <span>CHAPTER {month.number} / 12</span>
              <strong>{month.name.toUpperCase()}</strong>
              <small>{month.theme}</small>
            </div>
            <div className="movie-stage">
              <div className="movie-sky-glow" />
              <div className="movie-stars">✦　　✧　　 ✦　　　✧　　✦</div>
              <motion.div className="movie-prop" key={`${monthIndex}-prop`} initial={{ scale: .4, rotate: -25, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 120 }}>{sceneProps[monthIndex % sceneProps.length]}</motion.div>
              <motion.div className="movie-character movie-character-left" key={`${monthIndex}-left`} initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 80 }}>
                <div className="character-dialogue">{card.title}</div>
                <div className="movie-avatar">{leftCharacter}</div><div className="avatar-shadow" />
              </motion.div>
              <motion.div className="movie-character movie-character-right" key={`${monthIndex}-right`} initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 80 }}>
                <div className="character-dialogue dialogue-right">{current.cardIndex === 0 ? 'New month, new plot twist!' : 'One step at a time!'}</div>
                <div className="movie-avatar">{rightCharacter}</div><div className="avatar-shadow" />
              </motion.div>
              <div className="movie-ground" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div className="movie-story" key={`${monthIndex}-${current.cardIndex}`} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: .35 }}>
                <div className="story-type">{card.type} MOMENT · {current.cardIndex + 1} / {month.cards.length}</div>
                <h2>{card.emoji} {card.title}</h2>
                <p>{card.body}</p>
              </motion.div>
            </AnimatePresence>
            <footer className="movie-controls">
              <span>{String(momentIndex + 1).padStart(2, '0')} / {moments.length} SCENES · {mode.toUpperCase()}</span>
              <div className="movie-control-buttons">
                <button onClick={goPrevious} disabled={momentIndex === 0} aria-label="Previous scene"><ArrowLeft size={16}/> PREV</button>
                {mode === 'fast' && (
                  <button onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={17}/> : <Play size={17}/>} {playing ? 'PAUSE' : 'PLAY'}</button>
                )}
                <button onClick={goNext}>NEXT <ArrowRight size={16}/></button>
              </div>
            </footer>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
