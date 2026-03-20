import LogoImg from './LogoImg'
import { useSectionReveal } from '../hooks/useSectionReveal'

export default function Footer() {
  const [ref, shown] = useSectionReveal({ threshold: 0.3, rootMargin: '0px' })

  return (
    <footer ref={ref} className={shown ? 'section-animate--shown' : ''}>
      <LogoImg alt="Banza" />
      <span className="f-copy">banza.xyz © 2026. All rights reserved.</span>
    </footer>
  )
}
