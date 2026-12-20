import { useRef, useState, type CSSProperties } from 'react'

const GREETING = 'Well hey there welcome'
const LETTER_STAGGER_S = 0.04
const WAVES = 3
const WAVE_STAGGER_S = 0.15
const REPLAYS_BEFORE_TIP = 2
const REPLAYS_BEFORE_PARTY = 5
const TIP_TONES = ['blue', 'purple', 'green', 'peach', 'pink']

export default function WelcomeHeader() {
  const words = GREETING.split(' ')
  const letterCount = words.join('').length
  const waveDelay = letterCount * LETTER_STAGGER_S + 0.4
  let letterIndex = 0

  const [run, setRun] = useState(0)
  const playing = useRef(true)
  const lastWave = useRef<HTMLSpanElement>(null)

  const replay = () => {
    if (playing.current) return
    playing.current = true
    setRun((r) => r + 1)
  }

  return (
    <header className="layout__masthead welcome-header">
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
                    animationDelay: `${letterIndex++ * LETTER_STAGGER_S}s`,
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
              style={{ animationDelay: `${waveDelay + j * WAVE_STAGGER_S}s` }}
            >
              👋
            </span>
          ))}
          {run > REPLAYS_BEFORE_TIP && (
            <span
              className="welcome-header__tip"
              style={
                {
                  '--tip-bg': `var(--color-work-${
                    TIP_TONES[(run - REPLAYS_BEFORE_TIP - 1) % TIP_TONES.length]
                  })`,
                } as CSSProperties
              }
            >
              {run > REPLAYS_BEFORE_PARTY
                ? "ok let's have a party 🪩🪩🪩"
                : 'ok someone is having fun'}
            </span>
          )}
        </span>
      </p>
    </header>
  )
}
