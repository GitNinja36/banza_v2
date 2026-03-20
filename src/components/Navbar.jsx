import { useEffect, useState } from 'react'
import LogoImg from './LogoImg'
import { scrollToId, scrollToTop } from '../utils/scroll'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'nav--scrolled' : ''}>
      <button type="button" className="nav-logo" onClick={scrollToTop} aria-label="Scroll to top">
        <LogoImg alt="Banza" loading="eager" fetchPriority="high" />
      </button>
      <div className="nav-links">
        <button type="button" className="nl" onClick={() => scrollToId('how-it-works')}>
          How it works
        </button>
        <button type="button" className="nl" onClick={() => scrollToId('experience')}>
          Experience
        </button>
        <button type="button" className="nl" onClick={() => scrollToId('privacy')}>
          Privacy
        </button>
      </div>
      <div className="nav-right">
        <button type="button" className="nav-dl" onClick={() => scrollToId('download')}>
          Download
        </button>
      </div>
    </nav>
  )
}
