import { useSectionReveal } from '../hooks/useSectionReveal'

export default function StatsStrip() {
  const [ref, shown] = useSectionReveal()

  return (
    <div ref={ref} className={`strip${shown ? ' section-animate--shown' : ''}`}>
      <div className="sitem">
        <div className="slabel">Users building Twins</div>
        <div className="sval">
          200<span>K+</span>
        </div>
      </div>
      <div className="sitem">
        <div className="slabel">Monthly active</div>
        <div className="sval">
          90<span>K+</span>
        </div>
      </div>
      <div className="sitem">
        <div className="slabel">Drops distributed</div>
        <div className="sval">
          300<span>M+</span>
        </div>
      </div>
      <div className="sitem">
        <div className="slabel">Twin AI: always free</div>
        <div className="sval" style={{ color: 'var(--orange)', fontSize: '20px', paddingTop: '3px' }}>
          Committed ✓
        </div>
      </div>
    </div>
  )
}
