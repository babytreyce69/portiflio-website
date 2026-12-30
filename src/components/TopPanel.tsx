export default function TopPanel({ onContact }: { onContact: () => void }) {
  const avatarSrc = `${import.meta.env.BASE_URL}assets/avatar-photo.jpg`

  return (
    <header className="top-panel">
      <img
        className="top-panel__avatar"
        src={avatarSrc}
        alt="Photo of Treyce Meredith"
        width={96}
        height={96}
      />

      <div className="top-panel__content">
        <h1 className="top-panel__title">Treyce Is a Growth Designer</h1>
        <p className="top-panel__bio">
          Treyce has been growth designing for 10 years. He has worked across
          the full customer lifecycle like Acquisition, Activation and
          Monetization.
        </p>
      </div>

      <button type="button" className="contact-button" onClick={onContact}>
        Contact
      </button>
    </header>
  )
}
