import { useEffect, useRef } from 'react'

const contact = {
  email: 'Treycemeredith@gmail.com',
  phone: '',
}

type ContactModalProps = {
  open: boolean
  onClose: () => void
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      className="contact-modal"
      aria-labelledby="contact-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="contact-modal__panel">
        <div className="contact-modal__header">
          <h2 id="contact-modal-title" className="contact-modal__title">
            Reach out
          </h2>
          <button
            type="button"
            className="contact-modal__close"
            aria-label="Close"
            onClick={onClose}
          >
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path
                d="M3 3l10 10M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>

        <dl className="contact-modal__list">
          <div className="contact-modal__row">
            <dt>Email</dt>
            <dd>
              <a className="text-link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
          </div>
          {contact.phone && (
            <div className="contact-modal__row">
              <dt>Phone</dt>
              <dd>
                <a
                  className="text-link"
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </dialog>
  )
}
