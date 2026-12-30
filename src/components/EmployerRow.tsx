import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { logo, type Employer, type WorkCard } from './workCards'

const DRAG_THRESHOLD_PX = 5

type Props = {
  employer: Employer
  cards: { card: WorkCard; index: number }[]
  onOpen: (index: number) => void
}

export default function EmployerRow({ employer, cards, onOpen }: Props) {
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 })
  const [edges, setEdges] = useState({ start: true, end: false })
  const [dragging, setDragging] = useState(false)

  const updateEdges = useCallback(() => {
    const el = scroller.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateEdges])

  const scrollByCard = (direction: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    const first = el.querySelector<HTMLElement>('.work-card')
    const step = (first?.offsetWidth ?? el.clientWidth * 0.8) + 16
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = scroller.current
    if (!el) return
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: el.scrollLeft,
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    const el = scroller.current
    if (!state.active || !el) return
    const dx = e.clientX - state.startX
    if (!state.moved && Math.abs(dx) < DRAG_THRESHOLD_PX) return
    if (!state.moved) {
      state.moved = true
      setDragging(true)
      el.setPointerCapture(e.pointerId)
    }
    el.scrollLeft = state.startLeft - dx
  }

  const endDrag = () => {
    if (!drag.current.active) return
    drag.current.active = false
    setDragging(false)
  }

  return (
    <section
      className="employer-row"
      aria-label={`${employer.name} work`}
      style={{ '--card-h': employer.cardHeight } as CSSProperties}
    >
      <div className="employer-row__label">
        <span className="employer-row__logo">
          <img src={logo(employer.brand)} alt="" width={24} height={24} />
        </span>
        <p className="employer-row__name">
          {employer.name}
          <br />
          {employer.subtitle}
        </p>
      </div>

      <div className="employer-row__viewport">
        <div
          ref={scroller}
          className={`employer-row__scroller${dragging ? ' is-dragging' : ''}`}
          onScroll={updateEdges}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (drag.current.moved) {
              e.preventDefault()
              e.stopPropagation()
              drag.current.moved = false
            }
          }}
        >
          {cards.map(({ card, index }) => (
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
                <img
                  src={card.src}
                  alt=""
                  className="work-card__media"
                  draggable={false}
                />
              )}
              <button
                type="button"
                className="work-card__open"
                aria-label={`View ${card.label}`}
                onClick={() => onOpen(index)}
              />
              <figcaption className="work-card__caption">
                <img
                  className="work-card__logo"
                  src={logo(card.brand)}
                  alt={employer.name}
                />
                {card.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <button
          type="button"
          className="employer-row__arrow employer-row__arrow--prev"
          aria-label={`Scroll ${employer.name} work left`}
          hidden={edges.start}
          onClick={() => scrollByCard(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="employer-row__arrow employer-row__arrow--next"
          aria-label={`Scroll ${employer.name} work right`}
          hidden={edges.end}
          onClick={() => scrollByCard(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  )
}
