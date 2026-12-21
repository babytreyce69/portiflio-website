import { useEffect, useRef, useState } from 'react'
import { brandNames, logo, type WorkCard } from './workCards'

type LightboxProps = {
  cards: WorkCard[]
  index: number | null
  onChange: (index: number) => void
  onClose: () => void
  onReachOut: () => void
}

const SWIPE_THRESHOLD = 48

export default function Lightbox({
  cards,
  index,
  onChange,
  onClose,
  onReachOut,
}: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set())
  const open = index !== null

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) {
      el.showModal()
      el.querySelector<HTMLElement>('.lightbox__close')?.focus()
    }
    if (!open && el.open) el.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    if (index === null) return
    for (const step of [1, -1]) {
      const neighbor = cards[(index + step + cards.length) % cards.length]
      if (neighbor.media !== 'video') new Image().src = neighbor.src
    }
  }, [cards, index])

  const go = (step: number) => {
    if (index === null) return
    onChange((index + step + cards.length) % cards.length)
  }

  const card = index === null ? null : cards[index]
  const ready = card ? loaded.has(card.id) : false
  const markLoaded = (id: string) =>
    setLoaded((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Portfolio preview gallery"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          go(1)
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          go(-1)
        }
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (
          target === e.currentTarget ||
          target.classList.contains('lightbox__stage')
        ) {
          onClose()
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const delta = e.changedTouches[0].clientX - touchStartX.current
        touchStartX.current = null
        if (Math.abs(delta) >= SWIPE_THRESHOLD) go(delta < 0 ? 1 : -1)
      }}
    >
      {card && index !== null && (
        <>
          <header className="lightbox__header">
            <h2 className="lightbox__heading">Portfolio preview</h2>
            <p className="lightbox__subheading">
              For a full portfolio feel free to{' '}
              <button type="button" className="text-link" onClick={onReachOut}>
                reach out
              </button>
            </p>
          </header>

          <button
            type="button"
            className="lightbox__button lightbox__close"
            aria-label="Close gallery"
            onClick={onClose}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path
                d="M3 3l10 10M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox__button lightbox__nav lightbox__nav--prev"
            aria-label="Previous project"
            onClick={() => go(-1)}
          >
            <Chevron direction="left" />
          </button>

          <div className="lightbox__stage">
            {!ready && (
              <span
                className="lightbox__loader"
                role="status"
                aria-label="Loading"
              >
                <span aria-hidden="true">👋</span>
              </span>
            )}
            <div
              key={card.id}
              className={`lightbox__item${ready ? '' : ' is-loading'}`}
            >
              <h2 className="lightbox__title">
                <img
                  className="lightbox__title-logo"
                  src={logo(card.brand)}
                  alt={brandNames[card.brand]}
                />
                {card.label}
              </h2>
              <figure
                className={`lightbox__slide lightbox__slide--${card.tone}`}
              >
                {card.media === 'video' ? (
                  <video
                    className="lightbox__media"
                    src={card.src}
                    poster={card.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={card.label}
                    ref={(el) => {
                      if (el && el.readyState >= 2) markLoaded(card.id)
                    }}
                    onLoadedData={() => markLoaded(card.id)}
                    onError={() => markLoaded(card.id)}
                  />
                ) : (
                  <img
                    className="lightbox__media"
                    src={card.src}
                    alt={card.label}
                    ref={(el) => {
                      if (el?.complete && el.naturalWidth) markLoaded(card.id)
                    }}
                    onLoad={() => markLoaded(card.id)}
                    onError={() => markLoaded(card.id)}
                  />
                )}
              </figure>
            </div>
          </div>

          <button
            type="button"
            className="lightbox__button lightbox__nav lightbox__nav--next"
            aria-label="Next project"
            onClick={() => go(1)}
          >
            <Chevron direction="right" />
          </button>

          <div className="lightbox__footer">
            <span className="lightbox__counter" aria-live="polite">
              {index + 1} / {cards.length}
            </span>
            <div className="lightbox__dots">
              {cards.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  className="lightbox__dot"
                  aria-label={`Go to ${c.label}`}
                  aria-current={i === index}
                  onClick={() => onChange(i)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
