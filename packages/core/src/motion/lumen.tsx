'use client'

import { useLenis } from 'lenis/react'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { finePointer, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from './gsap'

/** Smoothly scrolls to an element through Lenis. */
export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (target: HTMLElement | null) => {
      if (!target) return
      if (lenis) lenis.scrollTo(target, { offset: -110 })
      else target.scrollIntoView()
    },
    [lenis],
  )
}

/** Honours `#id` on arrival and keeps scroll triggers measured in page order. */
export function ScrollKeeper() {
  const lenis = useLenis()
  const pathname = usePathname()
  useEffect(() => {
    if (!lenis) return
    const id = window.setTimeout(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      const hash = window.location.hash.slice(1)
      const target = hash ? document.getElementById(hash) : null
      if (target) lenis.scrollTo(target, { offset: -110, immediate: true, force: true })
    }, 120)
    return () => window.clearTimeout(id)
  }, [lenis, pathname])
  return null
}

/** Pointer follower that grows over links and shows the text of the nearest `[data-cursor]`. */
export function LabelCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  useEffect(() => setEnabled(finePointer() && !prefersReducedMotion()), [])

  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    const label = el.querySelector('span')!
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })
    let seen = false
    const move = (e: PointerEvent) => {
      if (!seen) {
        seen = true
        gsap.set(el, { x: e.clientX, y: e.clientY })
      }
      el.style.opacity = '1'
      xTo(e.clientX)
      yTo(e.clientY)
      const t = e.target as HTMLElement | null
      const tagged = t?.closest<HTMLElement>('[data-cursor]')
      const text = tagged?.dataset.cursor ?? ''
      const state = t?.closest('input, textarea, select') ? 'hide' : text ? 'label' : t?.closest('a, button') ? 'link' : 'idle'
      if (el.dataset.state !== state) el.dataset.state = state
      if (text && label.textContent !== text) label.textContent = text
    }
    const leave = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={ref} className="lcursor" aria-hidden="true" data-state="idle">
      <span />
    </div>
  )
}

/** One delegated listener tilts every `[data-tilt]` element toward the pointer and feeds it `--mx`/`--my`. */
export function TiltField() {
  useEffect(() => {
    if (!finePointer() || prefersReducedMotion()) return
    let current: HTMLElement | null = null
    const reset = (el: HTMLElement) => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' })
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-tilt]') ?? null
      if (el !== current) {
        if (current) reset(current)
        current = el
        if (el) gsap.set(el, { transformPerspective: 1000 })
      }
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const max = Number(el.dataset.tilt) || 6
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      gsap.to(el, { rotateX: (0.5 - y / r.height) * max, rotateY: (x / r.width - 0.5) * max, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return null
}

/** Media that starts as a small framed card and opens to full width while scrolling. */
export function ExpandMedia({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add({ wide: '(min-width: 800px)', motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
        const { wide, motion } = ctx.conditions as { wide: boolean; motion: boolean }
        if (!motion) return
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 15%', scrub: 0.5 } })
        tl.fromTo(el, { clipPath: `inset(0% ${wide ? 22 : 6}% 0% ${wide ? 22 : 6}% round 40px)` }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none' }, 0).fromTo(
          el.firstElementChild,
          { scale: 1.3 },
          { scale: 1, ease: 'none' },
          0,
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Pins its section and slides `[data-htrack]` sideways on wide screens; `[data-hbar]` fills with progress. */
export function HorizontalPin({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      const track = el?.querySelector<HTMLElement>('[data-htrack]')
      if (!el || !track) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        el.dataset.pinned = 'true'
        const dist = () => Math.max(0, track.scrollWidth - el.clientWidth)
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: () => (el.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'), end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        tl.to(track, { x: () => -dist(), ease: 'none' }, 0)
        const bar = el.querySelector('[data-hbar]')
        if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
        return () => {
          delete el.dataset.pinned
        }
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

/** Thin reading-progress bar fixed to the top of the viewport. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
  })
  return <div ref={ref} className="read-progress" aria-hidden="true" />
}

/** Draws every `[data-draw-line]` SVG path inside as the wrapper scrolls into view. */
export function DrawLines({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      gsap.fromTo(el.querySelectorAll('[data-draw-line]'), { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', stagger: 0.15, scrollTrigger: { trigger: el, start: 'top 80%', end: 'center 45%', scrub: 0.6 } })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Slowly zooms the first child while the wrapper crosses the viewport. */
export function ZoomOnScroll({ children, className, from = 1.2, to = 1 }: { children: ReactNode; className?: string; from?: number; to?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el?.firstElementChild || prefersReducedMotion()) return
      gsap.fromTo(el.firstElementChild, { scale: from }, { scale: to, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Pins `ref` on wide screens and steps through `count` states with scroll progress. */
export function useScrollStep(ref: RefObject<HTMLElement | null>, count: number) {
  const [step, setStep] = useState(0)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        el.dataset.pinned = 'true'
        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: `+=${count * 55}%`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            el.style.setProperty('--progress', String(self.progress))
            setStep(Math.min(count - 1, Math.floor(self.progress * count)))
          },
        })
        return () => {
          delete el.dataset.pinned
        }
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return [step, setStep] as const
}
