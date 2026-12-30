import TextLink from './TextLink'

const outsideLinks = [
  {
    label: 'Teaching on Maven',
    href: 'https://maven.com/p/016a24/designing-for-monetization',
  },
  {
    label: 'Writing on Substack',
    href: 'https://designingforneurodiversity.substack.com',
  },
  {
    label: 'Speaking at conferences and the like',
    href: 'https://www.youtube.com/watch?v=3aH--S3r9n4',
  },
] as const

const socialLinks = [
  {
    label: 'Treyce on X (Twitter)',
    href: 'https://x.com/babytreyce',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'Treyce on LinkedIn',
    href: 'https://www.linkedin.com/in/treycemeredith',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
] as const

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__find">
        <h2 className="site-footer__title">Find Treyce</h2>
        <ul className="social-links">
          {socialLinks.map(({ label, href, path }) => (
            <li key={label}>
              <a
                className="social-link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ul className="site-footer__links">
        {outsideLinks.map(({ label, href }) => (
          <li key={label}>
            <TextLink href={href}>{label}</TextLink>
          </li>
        ))}
      </ul>
    </footer>
  )
}
