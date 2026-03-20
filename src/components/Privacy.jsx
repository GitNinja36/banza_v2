import { useSectionReveal } from '../hooks/useSectionReveal'

export default function Privacy() {
  const [ref, shown] = useSectionReveal()

  return (
    <div id="privacy" ref={ref} className={`privacy-wrap${shown ? ' section-animate--shown' : ''}`}>
      <div className="privacy-inner">
        <div className="privacy-copy">
          <div className="priv-eyebrow">Built for Privacy</div>
          <h2 className="priv-h">Secured by design.</h2>
          <p className="priv-p">
            Everything you connect is encrypted, anonymised, and entirely under your control. That&apos;s not just a policy.
            It&apos;s how we built the Twin to be.
          </p>
          <div className="priv-statement">
            <p>
              You&apos;ve already shared your patterns with Netflix, Spotify, Amazon, and dozens of other apps.{' '}
              <strong>Banza lets you finally benefit from it</strong>, through an AI experience that&apos;s actually personal
              and entirely on your terms.
            </p>
          </div>
        </div>
        <div className="privacy-cards">
          <div className="priv-card">
            <div className="priv-icon">👁️</div>
            <div className="priv-title">Stay in control</div>
            <p className="priv-text">
              See exactly what&apos;s connected and what your Twin has learned. Remove anything, anytime.
            </p>
          </div>
          <div className="priv-card">
            <div className="priv-icon">🧠</div>
            <div className="priv-title">Understanding, not noise</div>
            <p className="priv-text">
              Your Twin keeps what&apos;s useful and leaves the clutter behind. Patterns and preferences, not a raw log.
            </p>
          </div>
          <div className="priv-card">
            <div className="priv-icon">🔌</div>
            <div className="priv-title">No surprises</div>
            <p className="priv-text">
              Know exactly what happens when you train your Twin and what stays outside it. Full visibility, always.
            </p>
          </div>
          <div className="priv-card">
            <div className="priv-icon">🗑️</div>
            <div className="priv-title">Reset any time</div>
            <p className="priv-text">
              Disconnect apps, delete memories, or start completely fresh. Clearly and immediately, no questions asked.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
