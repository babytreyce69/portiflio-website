const GREETING = 'Well hey there welcome'
const LETTER_STAGGER_S = 0.04
const WAVES = 3
const WAVE_STAGGER_S = 0.15

export default function WelcomeHeader() {
  const words = GREETING.split(' ')
  const letterCount = words.join('').length
  const waveDelay = letterCount * LETTER_STAGGER_S + 0.4
  let letterIndex = 0

  return (
    <header className="layout__masthead welcome-header">
      <h2 className="sr-only">Well hey there, welcome!</h2>
      <p className="welcome-header__text" aria-hidden="true">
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
              className="welcome-header__wave"
              style={{ animationDelay: `${waveDelay + j * WAVE_STAGGER_S}s` }}
            >
              👋
            </span>
          ))}
        </span>
      </p>
    </header>
  )
}
