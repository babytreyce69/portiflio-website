import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'

const GREETING = 'Well hey there welcome'
const LETTER_STAGGER_S = 0.04
const LETTER_HOP_S = 0.7
const WAVES = 3
const WAVE_STAGGER_S = 0.06
const WAVE_S = 1.2
const REPLAY_S = 1.75
const REPLAYS_BEFORE_TIP = 2
const REPLAYS_BEFORE_LOTS_OF_FUN = 4
const REPLAYS_BEFORE_PARTY = 5
const TIP_TONES = ['blue', 'purple', 'green', 'peach', 'pink']

export default function WelcomeHeader() {
  const words = GREETING.split(' ')
  const letterCount = words.join('').length
  const waveDelay = letterCount * LETTER_STAGGER_S + 0.4
  const loadS = waveDelay + (WAVES - 1) * WAVE_STAGGER_S + WAVE_S
  let letterIndex = 0

  const [run, setRun] = useState(0)
  const speed = run === 0 ? 1 : REPLAY_S / loadS
  const playing = useRef(true)
  const lastWave = useRef<HTMLSpanElement>(null)
  const tip = useRef<HTMLSpanElement>(null)
  const [hovering, setHovering] = useState(false)

  const showTip = hovering && run > REPLAYS_BEFORE_TIP
  const tipTone =
    TIP_TONES[Math.max(0, run - REPLAYS_BEFORE_TIP - 1) % TIP_TONES.length]

  const replay = () => {
    if (playing.current) return
    playing.current = true
    setRun((r) => r + 1)
  }

  const followMouse = (e: MouseEvent<HTMLElement>) => {
    const el = tip.current
    if (!el) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    el.style.setProperty('--tip-x', `${x}px`)
    el.style.setProperty('--tip-y', `${e.clientY - box.top}px`)
    el.toggleAttribute('data-flip', x + el.offsetWidth + 24 > box.width)
  }

  return (
    <header
      className="layout__masthead welcome-header"
      onMouseEnter={(e) => {
        setHovering(true)
        followMouse(e)
      }}
      onMouseMove={followMouse}
      onMouseLeave={() => setHovering(false)}
    >
      <h2 className="sr-only">Well hey there, welcome!</h2>
      <p
        key={run}
        className="welcome-header__text"
        aria-hidden="true"
        onMouseEnter={replay}
        onAnimationEnd={(e) => {
          if (e.target === lastWave.current) {
            playing.current = false
          }
        }}
      >
        {words.map((word, w) => (
          <span key={w}>
            <span className="welcome-header__word">
              {Array.from(word, (letter, l) => (
                <span
                  key={l}
                  className="welcome-header__letter"
                  style={{
                    animationDelay: `${letterIndex++ * LETTER_STAGGER_S * speed}s`,
                    animationDuration: `${LETTER_HOP_S * speed}s`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>{' '}
          </span>
        ))}
        <span className="welcome-header__waves">
          {Array.from({ length: WAVES }, (_, j) => (
            <span
              key={j}
              ref={j === WAVES - 1 ? lastWave : undefined}
              className="welcome-header__wave"
              style={{
                animationDelay: `${(waveDelay + j * WAVE_STAGGER_S) * speed}s`,
                animationDuration: `${WAVE_S * speed}s`,
              }}
            >
              👋
            </span>
          ))}
        </span>
      </p>
      <span
        ref={tip}
        className={`welcome-header__tip${showTip ? ' is-visible' : ''}`}
        aria-hidden="true"
        style={{ '--tip-bg': `var(--color-work-${tipTone})` } as CSSProperties}
      >
        {run > REPLAYS_BEFORE_PARTY
          ? "ok let's have a party 🪩🪩🪩"
          : run > REPLAYS_BEFORE_LOTS_OF_FUN
            ? "ok now someone's having a lot of fun"
            : 'ok someone is having fun'}
      </span>
    </header>
  )
}
