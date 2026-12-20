import { useEffect, useRef } from 'react'
import BioColumn from './components/BioColumn'
import CardColumn from './components/CardColumn'
import WelcomeHeader from './components/WelcomeHeader'

function App() {
  const layoutRef = useRef<HTMLElement>(null)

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
