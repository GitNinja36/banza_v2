import { useState } from 'react'
import LogoImg from './LogoImg'

const HERO_PILLS = [
  {
    emoji: '🍽️',
    label: 'Dinner ideas that fit tonight',
    body: (
      <p className="ppill-rec-text">
        Based on your love for <strong>North Indian comfort food</strong> and your protein goals this week,{' '}
        <strong>Dal Makhani with jeera rice</strong> is exactly what tonight calls for.
      </p>
    ),
  },
  {
    emoji: '🎬',
    label: 'Something worth watching',
    body: (
      <p className="ppill-rec-text">
        You finished three <strong>true crime documentaries</strong> this month. <strong>The Jinx Part II</strong> just
        dropped and it&apos;s exactly your pace.
      </p>
    ),
  },
  {
    emoji: '🛍️',
    label: 'A smarter shortlist',
    body: (
      <p className="ppill-rec-text">
        You&apos;ve revisited <strong>running shoes</strong> four times this month. Here are three options under ₹6,000
        that match your <strong>neutral gait and wide fit</strong> preference.
      </p>
    ),
  },
]

export function HeroPhone() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="phone-wrap">
      <div className="phone-halo" />
      <div className="phone">
        <div className="pbr" />
        <div className="pbr2" />
        <div className="pnotch" />
        <div className="pscreen">
          <div className="ptop">
            <LogoImg alt="banza" />
            <span className="pdot" />
          </div>
          <div className="pcard">
            <div className="ptag">Your Twin says</div>
            <p className="pmsg">
              Based on your Tuesday patterns, you&apos;re probably craving something <strong>comforting</strong>{' '}
              tonight. Here&apos;s what I&apos;d suggest.
            </p>
          </div>
          <div className="pbar-wrap">
            <div className="pbar" />
          </div>
          <div className="preview-pills">
            {HERO_PILLS.map((pill, i) => (
              <div
                key={pill.label}
                role="button"
                tabIndex={0}
                className={`ppill${openIndex === i ? ' open' : ''}`}
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(i)
                  }
                }}
              >
                <div className="ppill-header">
                  <span className="ppill-emoji">{pill.emoji}</span>
                  <span className="ppill-label">{pill.label}</span>
                  <span className="ppill-arrow">▶</span>
                </div>
                <div className="ppill-body">
                  <div className="ppill-rec">
                    <div className="ppill-rec-label">Twin recommendation</div>
                    {pill.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ExperiencePhone() {
  return (
    <div className="phone-wrap" style={{ animationDelay: '-1.2s' }}>
      <div className="phone-halo" />
      <div className="phone">
        <div className="pbr" />
        <div className="pbr2" />
        <div className="pnotch" />
        <div className="pscreen">
          <div className="ptop">
            <LogoImg alt="banza" />
            <span className="pdot" />
          </div>
          <div className="pcard" style={{ marginBottom: '6px' }}>
            <div className="ptag">🍜 Tonight&apos;s dinner</div>
            <p className="pmsg">
              Dal Makhani at home, <strong>ready in 30 min.</strong> Matches your macros and your Tuesday comfort craving.
            </p>
          </div>
          <div
            className="pcard"
            style={{
              margin: '0 12px 6px',
              background: 'rgba(249,115,0,0.08)',
              borderColor: 'rgba(249,115,0,0.2)',
            }}
          >
            <div className="ptag">🎬 Worth watching</div>
            <p className="pmsg">
              The Jinx Part II — because you just finished <strong>three true crime docs</strong> this month.
            </p>
          </div>
          <div className="pcard" style={{ margin: '0 12px 6px' }}>
            <div className="ptag">✈️ Weekend escape</div>
            <p className="pmsg">
              Coorg, 4hrs away. <strong>Good coffee, no crowds.</strong> Fits your easy-getaway preference.
            </p>
          </div>
          <div
            className="phone-confidence"
            style={{ padding: '8px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '8px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: '#4B5563',
              }}
            >
              Twin confidence
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '10px',
                fontWeight: 700,
                color: 'var(--orange)',
              }}
            >
              91%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
