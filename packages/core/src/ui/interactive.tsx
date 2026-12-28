'use client'

import Link from 'next/link'
import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../motion/gsap'

/** Button/link that leans toward the pointer (adapted from React Bits "Magnet"). */
export function Magnetic({ href, children, className, strength = 0.28, external }: { href: string; children: ReactNode; className?: string; strength?: number; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current
      if (!el || !contextSafe || prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * strength)
        yTo((e.clientY - (r.top + r.height / 2)) * strength)
      })
      const leave = contextSafe(() => {
        xTo(0)
        yTo(0)
      })
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref },
  )
  if (external) {
    return (
      <a ref={ref} href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">
        {children}
      </a>
    )
  }
  return (
    <Link ref={ref} href={href} className={className}>
      {children}
    </Link>
  )
}

/** Infinite marquee whose speed follows scroll velocity (adapted from React Bits "ScrollVelocity"). */
export function Marquee({ items, className, duration = 40, reverse = false, skew = false }: { items: string[]; className?: string; duration?: number; reverse?: boolean; skew?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const track = ref.current?.querySelector<HTMLElement>('[data-track]')
      if (!track || prefersReducedMotion()) return
      const loop = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, ease: 'none', duration, repeat: -1 })
      const speed = gsap.quickTo(loop, 'timeScale', { duration: 0.6, ease: 'power2.out' })
      const lean = skew ? gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' }) : null
      const settle = gsap
        .delayedCall(0.15, () => {
          lean?.(0)
          speed(1)
        })
        .pause()
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          const v = self.getVelocity()
          speed(1 + Math.min(Math.abs(v) / 400, 4))
          if (lean) {
            lean(gsap.utils.clamp(-10, 10, v / -180))
            settle.restart(true)
          }
        },
        onLeave: () => speed(1),
      })
    },
    { scope: ref },
  )
  const row = [...items, ...items]
  return (
    <div ref={ref} className={['marquee', className].filter(Boolean).join(' ')} role="group" aria-label={items.join(', ')}>
      <div data-track className="marquee-track" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
