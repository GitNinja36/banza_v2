import { useSectionReveal } from '../hooks/useSectionReveal'

export default function Divider({ style }) {
  const [ref, shown] = useSectionReveal({ threshold: 0.25, rootMargin: '0px 0px -5% 0px' })

  return (
    <div
      ref={ref}
      className={`div-line div-line--reveal${shown ? ' is-visible' : ''}`}
      style={style}
    />
  )
}
