import { useState } from 'react'
import EmployerRow from './EmployerRow'
import Lightbox from './Lightbox'
import { employers, workCards } from './workCards'

export default function WorkSection({
  onContact,
}: {
  onContact: () => void
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="work-section">
      <div className="work-header">
        <h2 className="work-title">Portfolio preview</h2>
      </div>

      <div className="work-rows">
        {employers.map((employer) => (
          <EmployerRow
            key={employer.brand}
            employer={employer}
            cards={workCards
              .map((card, index) => ({ card, index }))
              .filter(({ card }) => card.brand === employer.brand)}
            onOpen={setActiveIndex}
          />
        ))}
      </div>

      <Lightbox
        cards={workCards}
        index={activeIndex}
        onChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        onReachOut={onContact}
      />
    </section>
  )
}
