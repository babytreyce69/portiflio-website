type WorkCard = {
  id: string
  label: string
  src: string
  tone: 'blue' | 'purple' | 'green' | 'peach' | 'pink'
  wide?: boolean
  media?: 'image' | 'video'
  poster?: string
}

const asset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/work/${name}`

const workCards: WorkCard[] = [
  {
    id: 'mercury',
    label: 'Upsell banners',
    src: asset('mercury-plus.mp4'),
    poster: asset('mercury-plus-poster.jpg'),
    tone: 'blue',
    wide: true,
    media: 'video',
  },
  {
    id: 'phones',
    label: 'Mobile optimized onboarding',
    src: asset('phones.png'),
    tone: 'purple',
    wide: true,
  },
  {
    id: 'account',
    label: 'Account management redesign',
    src: asset('account.png'),
    tone: 'green',
  },
  {
    id: 'trial',
    label: 'Free trial upsells',
    src: asset('trial.png'),
    tone: 'peach',
  },
  {
    id: 'dropbox',
    label: 'Individual to team upsells',
    src: asset('dropbox.png'),
    tone: 'pink',
    wide: true,
  },
]

export default function CardColumn() {
  return (
    <section className="work-column">
      <div className="work-header">
        <h2 className="work-title">Recent work</h2>
        <p className="work-subtitle">
          For a more in depth case studies of my work, feel free to reach out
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
            <figcaption className="work-card__caption">{card.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
