import { useEffect, useState } from 'react'
import ContactModal from './components/ContactModal'
import SiteFooter from './components/SiteFooter'
import TopPanel from './components/TopPanel'
import WorkSection from './components/WorkSection'

const SELECTION_TONES = ['blue', 'purple', 'green', 'peach', 'pink']

function App() {
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    const pickHighlight = () => {
      const tone =
        SELECTION_TONES[Math.floor(Math.random() * SELECTION_TONES.length)]
      document.documentElement.style.setProperty(
        '--selection-bg',
        `var(--color-work-${tone})`,
      )
    }
    document.addEventListener('selectstart', pickHighlight)
    return () => document.removeEventListener('selectstart', pickHighlight)
  }, [])

  return (
    <main className="layout">
      <TopPanel onContact={() => setContactOpen(true)} />
      <WorkSection onContact={() => setContactOpen(true)} />
      <SiteFooter />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  )
}

export default App
