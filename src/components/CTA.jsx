import { useSectionReveal } from '../hooks/useSectionReveal'

export default function CTA() {
  const [ref, shown] = useSectionReveal()

  return (
    <div id="download" ref={ref} className={`cta-wrap${shown ? ' section-animate--shown' : ''}`}>
      <div className="cta-inner">
        <div className="cta-eyebrow mono">Ready when you are</div>
        <h2 className="cta-h">Ready to meet the AI that finally gets you?</h2>
        <p className="cta-p">
          Your apps already know parts of you. Banza helps you turn them into something useful, personal, and entirely under
          your control.
        </p>
        <div className="cta-actions">
          <button type="button" className="btn-p" style={{ padding: '18px 44px', fontSize: '16px', borderRadius: '14px' }}>
            Download Banza
          </button>
        </div>
        <p className="cta-note">Your Twin is waiting. Start with one app. Build from there.</p>
      </div>
    </div>
  )
}
