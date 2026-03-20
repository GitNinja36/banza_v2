/** Primary: Cloudinary CDN. Fallback: `public/banza-logo.png` (see `LogoImg.jsx`). */
export const BANZA_LOGO_CDN =
  'https://res.cloudinary.com/davtv5r1c/image/upload/v1773989760/image-removebg-preview-12_dfjlya.png'

/** Static default when CDN is unavailable */
export const BANZA_LOGO_LOCAL = '/banza-logo.png'

/** Alias — primary URL (CDN) */
export const BANZA_LOGO = BANZA_LOGO_CDN
