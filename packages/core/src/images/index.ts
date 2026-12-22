import manifest from './manifest.json'

export type ImageName = keyof typeof manifest
export type ImageMeta = { width: number; height: number; widths: number[]; alt: string; credit: string; blur: string }

export const images = manifest as Record<ImageName, ImageMeta>

export const srcSet = (name: ImageName, format: 'avif' | 'webp') =>
  images[name].widths.map((w) => `/img/${name}-${w}.${format} ${w}w`).join(', ')

export const fallbackSrc = (name: ImageName) => {
  const { widths } = images[name]
  const w = widths.find((x) => x >= 1920) ?? widths[widths.length - 1]
  return `/img/${name}-${w}.webp`
}
