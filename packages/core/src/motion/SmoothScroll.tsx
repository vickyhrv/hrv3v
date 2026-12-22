'use client'

import type { LenisOptions } from 'lenis'
import { ReactLenis, useLenis } from 'lenis/react'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from './gsap'

function TickerSync() {
  const lenis = useLenis(ScrollTrigger.update)
  const pathname = usePathname()

  useEffect(() => {
    if (!lenis) return
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(raf)
  }, [lenis])

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname, lenis])

  return null
}

const expo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** Lenis driven by the GSAP ticker. `feel` tunes the inertia per design: Studio is snappy, Alpha glides. */
export function SmoothScroll({ children, feel = 'default', anchorOffset = 96 }: { children: ReactNode; feel?: 'default' | 'snappy' | 'glide'; anchorOffset?: number }) {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const options = useMemo<LenisOptions>(() => {
    const base: LenisOptions = { autoRaf: false, wheelMultiplier: 1, smoothWheel: !reduced, anchors: { offset: -anchorOffset } }
    if (feel === 'glide') return { ...base, duration: 1.4, easing: expo }
    return { ...base, lerp: feel === 'snappy' ? 0.12 : 0.14 }
  }, [reduced, feel, anchorOffset])

  return (
    <ReactLenis root options={options}>
      <TickerSync />
      {children}
    </ReactLenis>
  )
}
