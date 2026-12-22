'use client'

import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from './gsap'

/** Scroll-scrubbed vertical drift for images and decorative layers. */
export function Parallax({ children, amount = 12, className, style }: { children: ReactNode; amount?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const inner = ref.current.firstElementChild
      if (!inner) return
      gsap.set(inner, { height: `${100 + amount}%`, willChange: 'transform' })
      gsap.fromTo(
        inner,
        { yPercent: -amount / (100 + amount) * 100 },
        { yPercent: 0, ease: 'none', force3D: true, scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden', ...style }}>
      {children}
    </div>
  )
}

/** Clip-path wipe that uncovers an image as it enters the viewport. */
export function ImageReveal({ children, className, from = 'bottom' }: { children: ReactNode; className?: string; from?: 'bottom' | 'left' | 'center' }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const start = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', center: 'inset(18% 18% 18% 18% round 24px)' }[from]
      gsap.fromTo(
        ref.current,
        { clipPath: start },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } },
      )
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Counts a number up once when it scrolls into view. Renders the final value for no-JS and reduced motion. */
export function CountUp({ value, prefix = '', suffix = '', className }: { value: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const state = { n: 0 }
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(state.n)}${suffix}`
        },
      })
    },
    { scope: ref, dependencies: [value] },
  )
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}

/** Staggered entrance for a group of children (one orchestrated moment per section). */
export function Stagger({ as: Tag = 'div', children, className, selector = ':scope > *', y = 32 }: { as?: ElementType; children: ReactNode; className?: string; selector?: string; y?: number }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const items = ref.current.querySelectorAll(selector)
      gsap.from(items, { y, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/** Highlights words progressively as the paragraph scrolls through the viewport. */
export function ScrubText({ text, className, as: Tag = 'p' }: { text: string; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const words = ref.current.querySelectorAll('[data-w]')
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } },
      )
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} data-w aria-hidden="true">
          {w}{' '}
        </span>
      ))}
    </Tag>
  )
}

export const refreshScroll = () => ScrollTrigger.refresh()
