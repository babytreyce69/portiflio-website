import { useState } from 'react'
import ContactModal from './ContactModal'

type WorkCard = {
  id: string
  label: string
  src: string
  tone: 'blue' | 'purple' | 'green' | 'peach' | 'pink'
  brand: Brand
  wide?: boolean
  media?: 'image' | 'video'
  poster?: string
}

type Brand = 'mercury' | 'dropbox'

const brandNames: Record<Brand, string> = {
  mercury: 'Mercury',
  dropbox: 'Dropbox',
}

const logo = (brand: Brand) =>
  `${import.meta.env.BASE_URL}assets/logos/${brand}.svg`

const asset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/work/${name}`

const workCards: WorkCard[] = [
  {
    id: 'mercury',
    label: 'Upsell banners',
    src: asset('mercury-plus.mp4'),
    poster: asset('mercury-plus-poster.jpg'),
    tone: 'blue',
    brand: 'mercury',
    wide: true,
    media: 'video',
  },
  {
    id: 'phones',
    label: 'Mobile optimized onboarding',
    src: asset('phones.png'),
    tone: 'purple',
    brand: 'mercury',
    wide: true,
  },
  {
    id: 'account',
    label: 'Account redesign',
    src: asset('account.png'),
    tone: 'green',
    brand: 'dropbox',
  },
  {
    id: 'trial',
    label: 'Free trial upsells',
    src: asset('trial.png'),
    tone: 'peach',
    brand: 'dropbox',
  },
  {
    id: 'dropbox',
    label: 'Individual to team upsells',
    src: asset('dropbox.png'),
    tone: 'pink',
    brand: 'dropbox',
    wide: true,
  },
]

export default function CardColumn() {
  const [contactOpen, setContactOpen] = useState(false)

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
        {workCards.map((card) => (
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
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  )
}
