import { useState } from 'react'
import { BANZA_LOGO_CDN, BANZA_LOGO_LOCAL } from '../assets/constants'

export default function LogoImg({ alt, className, loading = 'lazy', ...rest }) {
  const [useLocal, setUseLocal] = useState(false)
  const src = useLocal ? BANZA_LOGO_LOCAL : BANZA_LOGO_CDN

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setUseLocal(true)}
      decoding="async"
    />
  )
}
