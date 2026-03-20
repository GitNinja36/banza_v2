import { HeroPhone } from './PhoneMockup'
import { scrollToId } from '../utils/scroll'

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero">
        <div className="hero-l">
          <div className="hero-tag">
            <span className="hero-dot" />
            Free to use, forever
          </div>
          <h1 className="hero-h">
            Build Your
            <br />
            <span>AI Twin.</span>
          </h1>
          <p className="hero-sub">
            The easiest way to train an AI that truly knows you? Connect the apps already living on your phone. They know
            your patterns. Your Twin learns from them instantly.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-p" onClick={() => scrollToId('download')}>
              Download Banza
            </button>
            <button type="button" className="btn-s" onClick={() => scrollToId('how-it-works')}>
              See how it works
            </button>
          </div>
          <p className="hero-note">
            Your AI Twin is 100% private. You decide what it learns, what it forgets, and what it can do for you.
          </p>
        </div>
        <div className="hero-r">
          <HeroPhone />
        </div>
      </div>
    </section>
  )
}
