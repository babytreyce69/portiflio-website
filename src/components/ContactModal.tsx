import { useEffect, useRef, useState } from 'react'

const contact = {
  email: 'Treycemeredith@gmail.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/treycemeredith',
}

const linkedinLabel = contact.linkedin.replace(/^https:\/\/(www\.)?/, '')

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <button
      type="button"
      className="contact-modal__action"
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      onClick={async () => {
        if (!(await copyText(text))) return
        setCopied(true)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setCopied(false), 1600)
      }}
    >
      {copied ? (
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path
            d="M3 8.5l3.2 3L13 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <rect
            x="5.5"
            y="5.5"
            width="8"
            height="8"
            rx="1.6"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M10.5 3.5v-.4A1.6 1.6 0 008.9 1.5H3.1A1.6 1.6 0 001.5 3.1v5.8a1.6 1.6 0 001.6 1.6h.4"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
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
              <CopyButton text={contact.email} label="email" />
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
                <CopyButton text={contact.phone} label="phone number" />
              </dd>
            </div>
          )}
          <div className="contact-modal__row">
            <dt>LinkedIn</dt>
            <dd>
              <a
                className="text-link"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {linkedinLabel}
              </a>
              <a
                className="contact-modal__action"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile in a new tab"
              >
                <svg
                  viewBox="0 0 16 16"
                  width="12"
                  height="12"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3H3.6A1.6 1.6 0 002 4.6v7.8A1.6 1.6 0 003.6 14h7.8a1.6 1.6 0 001.6-1.6V10M9 2h5v5M14 2L7.5 8.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
                Open
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </dialog>
  )
}
