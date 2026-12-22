import type { CSSProperties } from 'react'
import { images, srcSet, fallbackSrc, type ImageName } from '../images'

type Props = {
  name: ImageName
  sizes?: string
  className?: string
  priority?: boolean
  alt?: string
  position?: string
  style?: CSSProperties
}

/** Art-directed <picture> with AVIF/WebP srcsets up to 3840px and a blurred placeholder. */
export function Picture({ name, sizes = '100vw', className, priority = false, alt, position = 'center', style }: Props) {
  const meta = images[name]
  return (
    <picture className={className} style={{ display: 'block', backgroundImage: `url(${meta.blur})`, backgroundSize: 'cover', backgroundPosition: position, ...style }}>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, 'webp')} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export serves pre-optimised sets */}
      <img
        src={fallbackSrc(name)}
        alt={alt ?? meta.alt}
        width={meta.width}
        height={meta.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, display: 'block' }}
      />
    </picture>
  )
}
