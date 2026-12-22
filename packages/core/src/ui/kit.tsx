'use client'

import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '../motion/gsap'

/** Accessible disclosure list (WAI-ARIA accordion). Unstyled: versions target `[data-item]`, `[data-trigger]`, `[data-icon]` and `[data-panel]`. */
export function Accordion({ items, className, renderIndex }: { items: { q: string; a: string }[]; className?: string; renderIndex?: (i: number) => ReactNode }) {
  const uid = useId().replace(/:/g, '')
  const [open, setOpen] = useState<number | null>(0)
  const panels = useRef<(HTMLDivElement | null)[]>([])

  const toggle = (i: number) => {
    const next = open === i ? null : i
    const calm = prefersReducedMotion()
    const prev = open === null ? null : panels.current[open]
    if (prev) gsap.to(prev, { height: 0, duration: calm ? 0 : 0.5, ease: 'expo.out', overwrite: true, onComplete: () => gsap.set(prev, { visibility: 'hidden' }) })
    const el = next === null ? null : panels.current[next]
    if (el) {
      gsap.set(el, { visibility: 'visible' })
      gsap.fromTo(el, { height: 0 }, { height: 'auto', duration: calm ? 0 : 0.7, ease: 'expo.out', overwrite: true })
    }
    setOpen(next)
  }

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} data-item data-open={isOpen ? 'true' : 'false'}>
            <h3>
              <button type="button" id={`${uid}-t${i}`} aria-expanded={isOpen} aria-controls={`${uid}-p${i}`} data-trigger onClick={() => toggle(i)}>
                {renderIndex ? renderIndex(i) : null}
                <span data-question>{item.q}</span>
                <span data-icon aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${uid}-p${i}`}
              role="region"
              aria-labelledby={`${uid}-t${i}`}
              data-panel
              ref={(n) => {
                panels.current[i] = n
              }}
              style={{ height: i === 0 ? 'auto' : 0, visibility: i === 0 ? 'visible' : 'hidden', overflow: 'hidden' }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Live local time for an IANA zone; renders a placeholder on the server to avoid mismatches. */
export function LocalTime({ tz, className }: { tz: string; className?: string }) {
  const [now, setNow] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz })
    const tick = () => setNow(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [tz])
  return (
    <time className={className} suppressHydrationWarning>
      {now ?? '--:--'}
    </time>
  )
}

/** Overlay menu: closes on navigation and Escape, pauses smooth scrolling while open and returns focus to the toggle. */
export function useMenu() {
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const lenis = useLenis()

  useEffect(() => {
    if (!open) return
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpenOn(null)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [open, lenis])

  return { open, toggle: () => setOpenOn(open ? null : pathname), toggleRef, panelRef }
}
