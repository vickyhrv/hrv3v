'use client'

import { useEffect, useRef } from 'react'
import type { AnimationItem } from 'lottie-web'
import { lottieLibrary, type LottieName } from './lottie-data'

type Props = {
  name: LottieName
  accent?: string
  ink?: string
  className?: string
  /** Omit for decorative icons next to a visible heading. */
  label?: string
  /** Play once when seen, then replay when the closest `[data-lottie-hover]` ancestor is hovered or focused. */
  once?: boolean
  size?: number
}

/** Plays a bundled brand animation only while visible; shows the last frame for reduced motion. */
export function Lottie({ name, accent, ink, className, label, once = false, size }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let anim: AnimationItem | undefined
    let cancelled = false
    let seen = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const host = once ? (el.closest<HTMLElement>('[data-lottie-hover]') ?? el) : null
    const replay = () => {
      if (!reduced) anim?.goToAndPlay(0, true)
    }

    import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
      if (cancelled) return
      anim = lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: !reduced && !once,
        autoplay: false,
        animationData: lottieLibrary[name](accent, ink),
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
      })
      if (reduced) anim.goToAndStop(anim.totalFrames - 1, true)
      else if (seen) anim.play()
    })

    const io = new IntersectionObserver(([entry]) => {
      if (reduced) return
      if (once) {
        if (!entry.isIntersecting || seen) return
        seen = true
        anim?.play()
        return
      }
      seen = entry.isIntersecting
      if (!anim) return
      if (entry.isIntersecting) anim.play()
      else anim.pause()
    })
    io.observe(el)
    host?.addEventListener('pointerenter', replay)
    host?.addEventListener('focusin', replay)

    return () => {
      cancelled = true
      io.disconnect()
      host?.removeEventListener('pointerenter', replay)
      host?.removeEventListener('focusin', replay)
      anim?.destroy()
    }
  }, [name, accent, ink, once])

  const style = size ? { width: size, height: size, flexShrink: 0 } : undefined
  return label ? <div ref={ref} className={className} style={style} role="img" aria-label={label} /> : <div ref={ref} className={className} style={style} aria-hidden="true" />
}
