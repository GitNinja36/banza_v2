import { useSectionReveal } from '../hooks/useSectionReveal'

const CONNECTED_APPS = [
  {
    name: 'Spotify',
    logo: 'https://res.cloudinary.com/davtv5r1c/image/upload/v1773990357/image_u9ujlf.png',
  },
  {
    name: 'Netflix',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/netflix.jpg',
  },
  {
    name: 'YouTube',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/youtube.png',
  },
  {
    name: 'Swiggy',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/swiggy.png',
  },
  {
    name: 'Flipkart',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/flipkart.png',
  },
  {
    name: 'Instagram',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/Instagram.png',
  },
  {
    name: 'Uber',
    logo: 'https://d1t3e5rrrumqz2.cloudfront.net/app-assets/platform_logos/uber.png',
  },
]

export function HowItWorks() {
  const [ref, shown] = useSectionReveal()

  return (
    <div id="how-it-works" ref={ref} className={`feat-row${shown ? ' section-animate--shown' : ''}`}>
      <div className="feat-copy">
        <div className="feat-eyebrow">How Banza Works</div>
        <h2 className="feat-h">Your apps already know you better than you think.</h2>
        <p className="feat-p">
          You spend hours every day on Spotify, Netflix, YouTube, Swiggy, Flipkart, and Instagram. Each tap, skip, save, and
          reorder is a signal. Banza turns those signals into a living picture of who you are, without you typing a single
          prompt.
        </p>
        <p className="feat-p" style={{ marginTop: '18px', fontSize: '15px', color: 'var(--light)', fontStyle: 'italic' }}>
          No long questionnaires. No forgetting what you told it last week. Just connect an app and your Twin starts
          learning.
        </p>
      </div>
      <div className="feat-visual">
        <div className="apps-card">
          <div className="apps-vents">
            <div className="vent" />
            <div className="vent" />
            <div className="vent" />
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: '9px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
              color: 'var(--mid)',
              marginBottom: '14px',
            }}
          >
            Connected apps
          </div>
          <div className="apps-grid">
            {CONNECTED_APPS.map(({ name, logo }) => (
              <div key={name} className="app-chip">
                <img className="app-chip__logo" src={logo} alt="" loading="lazy" decoding="async" />
                <span className="app-chip__label">{name}</span>
              </div>
            ))}
            <div
              className="app-chip"
              style={{ opacity: 0.45, border: '1.5px dashed var(--faint)', boxShadow: 'none', background: 'transparent' }}
            >
              <span className="app-chip__glyph">+</span>
              <span className="app-chip__label">More</span>
            </div>
          </div>
          <div className="apps-bar">
            <div className="apps-bar-label">
              <span>Twin learning</span>
              <span style={{ color: 'var(--orange)' }}>Active</span>
            </div>
            <div className="apps-bar-track">
              <div className="apps-bar-fill" />
            </div>
          </div>
          <div className="apps-learning">
            <div className="apps-learning-label">Latest insight</div>
            <div className="apps-learning-text">
              Your Twin has noticed you skip upbeat pop before 9am and replay lo-fi on weekday evenings. Mood profile
              updated.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function GoDeeper() {
  const [ref, shown] = useSectionReveal()

  return (
    <div ref={ref} className={`feat-row rev${shown ? ' section-animate--shown' : ''}`}>
      <div className="feat-copy">
        <div className="feat-eyebrow">Go deeper</div>
        <h2 className="feat-h">Teach it directly too.</h2>
        <p className="feat-p">
          Apps give context. You give nuance. Add quick surveys, daily check-ins, and voice notes so your Twin learns what
          you want right now, not just what you clicked last month.
        </p>
        <p className="feat-p" style={{ marginTop: '18px' }}>
          The more you teach it, the sharper it gets. Your Twin remembers. It never forgets what you&apos;ve told it, and it
          never starts from scratch.
        </p>
        <div className="free-badge" style={{ marginTop: '28px' }}>
          <span className="hero-dot" />
          <span className="free-badge-text">AI Twin functionality is free on Banza, always</span>
        </div>
      </div>
      <div className="feat-visual">
        <div className="intel-card">
          <div className="intel-header">
            <span className="intel-title">Your Taste Profile</span>
            <span className="intel-live">
              <span className="intel-live-dot" />
              Live
            </span>
          </div>
          <div className="intel-row">
            <span className="intel-key">Comfort food</span>
            <div className="intel-bar-bg">
              <div className="intel-bar" style={{ width: '84%' }} />
            </div>
            <span className="intel-pct">84%</span>
          </div>
          <div className="intel-row">
            <span className="intel-key">Documentary</span>
            <div className="intel-bar-bg">
              <div className="intel-bar" style={{ width: '77%' }} />
            </div>
            <span className="intel-pct">77%</span>
          </div>
          <div className="intel-row">
            <span className="intel-key">Short trips</span>
            <div className="intel-bar-bg">
              <div className="intel-bar" style={{ width: '91%' }} />
            </div>
            <span className="intel-pct">91%</span>
          </div>
          <div className="intel-row">
            <span className="intel-key">Quality bias</span>
            <div className="intel-bar-bg">
              <div className="intel-bar" style={{ width: '69%' }} />
            </div>
            <span className="intel-pct">69%</span>
          </div>
          <div className="intel-row">
            <span className="intel-key">Podcast fan</span>
            <div className="intel-bar-bg">
              <div className="intel-bar" style={{ width: '88%' }} />
            </div>
            <span className="intel-pct">88%</span>
          </div>
          <div className="intel-insight">
            <div className="intel-insight-label">From your check-in today</div>
            <p className="intel-insight-text">
              You mentioned wanting a <strong>low-effort weekend</strong>. Twin updated: prioritising nearby stays under 3
              hours away.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
