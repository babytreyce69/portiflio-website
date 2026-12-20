import { useEffect, useRef } from 'react'
import BioColumn from './components/BioColumn'
import CardColumn from './components/CardColumn'
import WelcomeHeader from './components/WelcomeHeader'

const SELECTION_TONES = ['blue', 'purple', 'green', 'peach', 'pink']

function App() {
  const layoutRef = useRef<HTMLElement>(null)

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

  useEffect(() => {
    const layout = layoutRef.current
    const bio = layout?.querySelector<HTMLElement>('.bio-column')
    if (!layout || !bio) return

    const observer = new ResizeObserver(() => {
      layout.style.setProperty('--bio-height', `${bio.offsetHeight}px`)
    })
    observer.observe(bio)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="layout" ref={layoutRef}>
      <WelcomeHeader />
      <BioColumn />
      <CardColumn />
    </main>
  )
}

export default App
