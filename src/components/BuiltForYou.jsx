import { useSectionReveal } from '../hooks/useSectionReveal'

export default function BuiltForYou() {
  const [ref, shown] = useSectionReveal()

  return (
    <div ref={ref} className={`tiles-wrap${shown ? ' section-animate--shown' : ''}`}>
      <div className="tiles-eyebrow">Built for You</div>
      <h2 className="tiles-h">Four things that make your Twin different.</h2>
      <div className="tiles-grid">
        <div className="tile">
          <div className="tile-icon-wrap">🔒</div>
          <div className="tile-tag">Private</div>
          <div className="tile-title">Your Twin lives only on Banza.</div>
          <p className="tile-text">
            Your information is never mined, sold, or shared. Everything stays encrypted and entirely under your control.
          </p>
        </div>
        <div className="tile">
          <div className="tile-icon-wrap">🪞</div>
          <div className="tile-tag">Personal</div>
          <div className="tile-title">It learns from you, not about you.</div>
          <p className="tile-text">
            What you watch at 2am, what you skip, what you save. Your Twin reflects your actual taste, not a generic profile
            built by an algorithm.
          </p>
        </div>
        <div className="tile">
          <div className="tile-icon-wrap">📈</div>
          <div className="tile-tag">Evolvable</div>
          <div className="tile-title">Sharper every time you use it.</div>
          <p className="tile-text">
            It can be corrected when it gets something wrong, and it never repeats the same mistake. The more you interact,
            the better it gets.
          </p>
        </div>
        <div className="tile">
          <div className="tile-icon-wrap">✏️</div>
          <div className="tile-tag">Customisable</div>
          <div className="tile-title">Name it. Style it. Make it yours.</div>
          <p className="tile-text">
            This is personal AI that actually feels personal. Set its name, shape its vibe, and build it into something
            that&apos;s genuinely yours.
          </p>
        </div>
      </div>
    </div>
  )
}
