const REPEAT = 6

function MarqueeGroup() {
  return (
    <div className="welcome-marquee__group">
      {Array.from({ length: REPEAT }, (_, i) => (
        <span key={i} className="welcome-marquee__item">
          Welcome
          <span className="welcome-marquee__wave">👋</span>
        </span>
      ))}
    </div>
  )
}

export default function WelcomeMarquee() {
  return (
    <header className="layout__masthead welcome-marquee">
      <h2 className="sr-only">Welcome!</h2>
      {/* The track holds two identical groups so a -50% shift loops seamlessly. */}
      <div className="welcome-marquee__track" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </header>
  )
}
