import { useSectionReveal } from '../hooks/useSectionReveal'

const ITEMS = [
  { quote: '"My AI Twin showed me a side of my patterns I never saw before."', name: 'Ayushi, 20', loc: 'Delhi' },
  { quote: '"The first app that respects me, gets me, and is actually working for me."', name: 'Karan, 23', loc: 'Bangalore' },
  { quote: '"Cross-app recommendations that actually vibe with me. Banza is legit."', name: 'Mehak, 21', loc: 'Pune' },
  { quote: '"I connect, I learn, and I earn. It\'s just built different."', name: 'Zayaan, 22', loc: 'Mumbai' },
]

export default function Testimonials() {
  const [ref, shown] = useSectionReveal()

  return (
    <div ref={ref} className={`testi-wrap${shown ? ' section-animate--shown' : ''}`}>
      <div className="testi-eyebrow">People are saying</div>
      <h2 className="testi-h">Join 200,000+ people building their AI Twins.</h2>
      <div className="testi-grid">
        {ITEMS.map((t) => (
          <div key={t.name} className="tc">
            <div className="tc-pin" />
            <p className="tc-q">{t.quote}</p>
            <div className="tc-name">{t.name}</div>
            <div className="tc-loc">{t.loc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
