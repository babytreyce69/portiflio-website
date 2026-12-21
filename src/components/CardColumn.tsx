import { useState } from 'react'
import ContactModal from './ContactModal'
import Lightbox from './Lightbox'
import { brandNames, logo, workCards } from './workCards'

export default function CardColumn() {
  const [contactOpen, setContactOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="work-column">
      <div className="work-header">
        <h2 className="work-title">Portfolio preview</h2>
        <p className="work-subtitle">
          For a full portfolio feel free to{' '}
          <button
            type="button"
            className="text-link"
            onClick={() => setContactOpen(true)}
          >
            reach out
          </button>
        </p>
      </div>

      <div className="work-grid">
        {workCards.map((card, i) => (
          <figure
            key={card.id}
            className={`work-card work-card--${card.tone}${
              card.wide ? ' work-card--wide' : ''
            }`}
          >
            {card.media === 'video' ? (
              <video
                className="work-card__media work-card__video"
                src={card.src}
                poster={card.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : (
              <img src={card.src} alt="" className="work-card__media" />
            )}
            <button
              type="button"
              className="work-card__open"
              aria-label={`View ${card.label}`}
              onClick={() => setActiveIndex(i)}
            />
            <figcaption className="work-card__caption">
              <img
                className="work-card__logo"
                src={logo(card.brand)}
                alt={brandNames[card.brand]}
              />
              {card.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox
        cards={workCards}
        index={activeIndex}
        onChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        onReachOut={() => setContactOpen(true)}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  )
}
