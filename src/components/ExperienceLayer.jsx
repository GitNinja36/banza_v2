import { ExperiencePhone } from './PhoneMockup'
import { useSectionReveal } from '../hooks/useSectionReveal'

const cardBase = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  padding: '15px 16px',
  borderRadius: '14px',
  background: 'var(--off)',
  boxShadow: 'var(--sc)',
}

export default function ExperienceLayer() {
  const [ref, shown] = useSectionReveal()

  return (
    <div id="experience" ref={ref} className={`feat-row${shown ? ' section-animate--shown' : ''}`}>
      <div className="feat-copy">
        <div className="feat-eyebrow">The Experience Layer</div>
        <h2 className="feat-h">Open Banza. Your Twin already has something for you.</h2>
        <p className="feat-p">
          This is what a trained Twin actually looks like in practice. Not a chatbot waiting for your prompt. A proactive
          guide across the everyday choices that shape your life.
        </p>
        <div className="exp-cat-stack" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '28px' }}>
          <div className="exp-cat-card" style={cardBase}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>🍜</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--black)', marginBottom: '3px' }}>Food</div>
              <div style={{ fontSize: '13px', color: 'var(--mid)', lineHeight: 1.6 }}>
                Dinner ideas, dish suggestions, restaurant picks, and reorder nudges based on what you actually repeat.
              </div>
            </div>
          </div>
          <div className="exp-cat-card" style={cardBase}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>🎬</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--black)', marginBottom: '3px' }}>
                Entertainment
              </div>
              <div style={{ fontSize: '13px', color: 'var(--mid)', lineHeight: 1.6 }}>
                Because you loved that podcast, your Twin knows you&apos;ll probably love this documentary too.
              </div>
            </div>
          </div>
          <div className="exp-cat-card" style={cardBase}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>🛍️</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--black)', marginBottom: '3px' }}>Shopping</div>
              <div style={{ fontSize: '13px', color: 'var(--mid)', lineHeight: 1.6 }}>
                A shortlist that fits your taste and budget, not just what&apos;s trending.
              </div>
            </div>
          </div>
          <div className="exp-cat-card" style={cardBase}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>✈️</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--black)', marginBottom: '3px' }}>Travel</div>
              <div style={{ fontSize: '13px', color: 'var(--mid)', lineHeight: 1.6 }}>
                Weekend plans and destination ideas shaped around how you actually travel: pace, food, and budget.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="feat-visual">
        <ExperiencePhone />
      </div>
    </div>
  )
}
