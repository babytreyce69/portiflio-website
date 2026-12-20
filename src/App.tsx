import BioColumn from './components/BioColumn'
import CardColumn from './components/CardColumn'
import WelcomeMarquee from './components/WelcomeMarquee'

function App() {
  return (
    <main className="layout">
      <WelcomeMarquee />
      <BioColumn />
      <CardColumn />
    </main>
  )
}

export default App
