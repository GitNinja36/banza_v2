import { useState } from 'react'
import { useSectionReveal } from '../hooks/useSectionReveal'

const FAQ_ITEMS = [
  {
    q: 'What exactly is a Banza AI Twin?',
    a: (
      <p className="faq-a-text">
        Your Banza AI Twin is a private, personalised AI built entirely from your own patterns and preferences. Unlike a
        generic chatbot that starts fresh every conversation, your Twin remembers what you love, what you skip, and what you
        save. It gets sharper over time and proactively suggests things across food, entertainment, shopping, and travel.
      </p>
    ),
  },
  {
    q: 'Why does Banza connect to my apps? Why not just let me type things in?',
    a: (
      <p className="faq-a-text">
        You already spend hours on your phone every day. Every skip, save, reorder, and tap is a rich signal about who you
        are. Connecting an app gives your Twin instant, accurate context without you writing a single prompt. It&apos;s the
        fastest, most natural way to build a Twin that actually knows you, and it means your Twin never forgets what
        you&apos;ve told it.
      </p>
    ),
  },
  {
    q: 'Is the AI Twin functionality really free?',
    a: (
      <p className="faq-a-text">
        Yes. Banza is committed to keeping the AI Twin functionality free on the app, always. Training your Twin, receiving
        proactive recommendations, and managing your preferences will never cost you anything. Banza Drops (rewards you can
        earn) are a bonus on top of the core experience.
      </p>
    ),
  },
  {
    q: 'What are Banza Drops?',
    a: (
      <p className="faq-a-text">
        Banza Drops are a rewards currency you earn by connecting apps, completing interactions, and training your Twin.
        Think of them as a bonus for the value your engagement creates. The core Twin experience is always free; Drops are an
        added benefit for active users.
      </p>
    ),
  },
  {
    q: 'How is my information handled?',
    a: (
      <p className="faq-a-text">
        Everything your Twin learns is encrypted, anonymised, and entirely under your control. Banza never mines, sells, or
        tracks your personal information. You can see exactly what&apos;s connected, disconnect any app at any time, and
        wipe your Twin&apos;s memory completely whenever you choose. Banza is fully aligned with GDPR and India&apos;s DPDP
        Act.
      </p>
    ),
  },
  {
    q: 'Can I correct my Twin if it gets something wrong?',
    a: (
      <p className="faq-a-text">
        Absolutely. Your Twin can be corrected any time, and it never repeats the same mistake. You can also add direct
        inputs via quick surveys, check-ins, and voice notes to refine exactly what it understands about you right now, not
        just what you engaged with last month.
      </p>
    ),
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, shown] = useSectionReveal()

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div ref={ref} className={`faq-wrap${shown ? ' section-animate--shown' : ''}`}>
      <div className="faq-eyebrow">Questions, explained</div>
      <h2 className="faq-h">
        Your Questions,
        <br />
        Answered.
      </h2>
      {FAQ_ITEMS.map((item, i) => (
        <div key={item.q} className={`faq-item${openIndex === i ? ' open' : ''}`}>
          <button type="button" className="faq-q" onClick={() => toggle(i)}>
            <span className="faq-q-text">{item.q}</span>
            <span className="faq-icon">+</span>
          </button>
          <div className="faq-a">{item.a}</div>
        </div>
      ))}
    </div>
  )
}
