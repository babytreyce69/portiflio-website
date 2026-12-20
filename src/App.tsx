import BioColumn from './components/BioColumn'
import CardColumn from './components/CardColumn'
import WelcomeHeader from './components/WelcomeHeader'

function App() {
  return (
    <main className="layout">
      <WelcomeHeader />
      <BioColumn />
      <CardColumn />
    </main>
  )
}

export default App
