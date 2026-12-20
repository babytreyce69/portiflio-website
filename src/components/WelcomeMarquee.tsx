const REPEAT = 4
const WAVES = 6

function MarqueeGroup() {
  return (
    <div className="welcome-marquee__group">
      {Array.from({ length: REPEAT }, (_, i) => (
        <span key={i} className="welcome-marquee__item">
          Well hey there welcome
          <span className="welcome-marquee__waves">
            {Array.from({ length: WAVES }, (_, j) => (
              <span
                key={j}
                className="welcome-marquee__wave"
                style={{ '--wave-index': j } as React.CSSProperties}
              >
                👋
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  )
}

export default function WelcomeMarquee() {
  return (
    <header className="layout__masthead welcome-marquee">
      <h2 className="sr-only">Well hey there, welcome!</h2>
      {/* The track holds two identical groups so a -50% shift loops seamlessly. */}
      <div className="welcome-marquee__track" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </header>
  )
}
