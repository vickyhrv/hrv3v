'use client'

// Interaction primitives ported from the NHG Studio and Alpha designs (styled-components removed; styling lives in each version's CSS).
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'
import { createElement, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { images, srcSet, type ImageName } from '../images'
import { finePointer, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from './gsap'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function Thumb({ name, size }: { name: ImageName; size: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export serves pre-optimised sets
    <img src={`/img/${name}-640.webp`} srcSet={srcSet(name, 'webp')} sizes={`${size}px`} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', background: `url(${images[name].blur}) center/cover` }} />
  )
}

/** Decorative pointer trail: photos pop in along the cursor path inside the parent and fall away. Fine pointers only. */
export function ImageTrail({ names, threshold = 90, width = 200, height = 250 }: { names: ImageName[]; threshold?: number; width?: number; height?: number }) {
  const root = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => setEnabled(finePointer() && !prefersReducedMotion()), [])

  useEffect(() => {
    const el = root.current
    const host = el?.parentElement
    if (!enabled || !el || !host) return
    const items = Array.from(el.children) as HTMLElement[]
    let idx = 0
    let z = 1
    let last = { x: 0, y: 0 }
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (Math.hypot(x - last.x, y - last.y) < threshold) return
      const dx = x - last.x
      last = { x, y }
      const item = items[idx % items.length]
      idx += 1
      gsap.killTweensOf(item)
      gsap.set(item, { x: x - width / 2, y: y - height / 2, zIndex: (z += 1), opacity: 1, scale: 0.6, rotate: gsap.utils.clamp(-14, 14, dx * 0.15) })
      gsap.timeline().to(item, { scale: 1, duration: 0.45, ease: 'expo.out' }).to(item, { y: `+=${height * 0.45}`, scale: 0.7, opacity: 0, duration: 0.9, ease: 'power3.in' }, 0.45)
    }
    host.addEventListener('pointermove', move)
    return () => host.removeEventListener('pointermove', move)
  }, [enabled, threshold, width, height])

  if (!enabled) return null
  return (
    <div ref={root} aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {names.map((n, i) => (
        <div key={i} style={{ position: 'absolute', top: 0, left: 0, width, height, opacity: 0, borderRadius: 14, overflow: 'hidden', willChange: 'transform' }}>
          <Thumb name={n} size={width} />
        </div>
      ))}
    </div>
  )
}

/** List whose rows (`data-preview={index}`) float their photo beside the pointer. Decorative: rows carry their own content. */
export function HoverPreview({ as = 'ul', names, children, className, width = 320, height = 220, radius = 16 }: { as?: 'ul' | 'ol' | 'div'; names: ImageName[]; children: ReactNode; className?: string; width?: number; height?: number; radius?: number }) {
  const root = useRef<HTMLElement>(null)
  const float = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(-1)

  useEffect(() => setEnabled(finePointer() && !prefersReducedMotion()), [])

  useEffect(() => {
    const el = root.current
    const box = float.current
    if (!enabled || !el || !box) return
    const xTo = gsap.quickTo(box, 'x', { duration: 0.55, ease: 'power3.out' })
    const yTo = gsap.quickTo(box, 'y', { duration: 0.55, ease: 'power3.out' })
    const rTo = gsap.quickTo(box, 'rotate', { duration: 0.8, ease: 'power3.out' })
    let lastX = 0
    const move = (e: PointerEvent) => {
      xTo(e.clientX - width / 2)
      yTo(e.clientY - height / 2)
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-preview]')
      setActive(row ? Number(row.dataset.preview) : -1)
    }
    const leave = () => setActive(-1)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [enabled, width, height])

  useEffect(() => {
    const box = float.current
    if (!box) return
    gsap.to(box, { scale: active >= 0 ? 1 : 0.4, opacity: active >= 0 ? 1 : 0, duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
  }, [active])

  return (
    <>
      {createElement(as, { ref: root, className }, children)}
      {enabled ? (
        <div ref={float} aria-hidden="true" style={{ position: 'fixed', top: 0, left: 0, width, height, borderRadius: radius, overflow: 'hidden', pointerEvents: 'none', zIndex: 60, opacity: 0, transform: 'scale(0.4)' }}>
          {names.map((n, i) => (
            <div key={i} style={{ position: 'absolute', inset: 0, clipPath: i === active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', transition: 'clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <Thumb name={n} size={width} />
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}

/** Decorative rotating ring of text that spins faster with scroll velocity. */
export function CircularText({ text, size = 160, duration = 18, className, children }: { text: string; size?: number; duration?: number; className?: string; children?: ReactNode }) {
  const uid = useId().replace(/:/g, '')
  const ring = useRef<SVGSVGElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)

  useGSAP(() => {
    if (!ring.current || prefersReducedMotion()) return
    tween.current = gsap.to(ring.current, { rotate: 360, duration, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
  })

  useLenis((l) => {
    const t = tween.current
    if (!t) return
    const boost = gsap.utils.clamp(-6, 6, l.velocity / 8)
    gsap.to(t, { timeScale: 1 + Math.abs(boost), duration: 0.2, overwrite: true })
    gsap.to(t, { timeScale: 1, duration: 1.2, delay: 0.2 })
  })

  const r = 42
  return (
    <span aria-hidden="true" className={className} style={{ position: 'relative', display: 'inline-grid', placeItems: 'center', width: size, height: size }}>
      <svg ref={ring} viewBox="0 0 100 100" width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <path id={`${uid}c`} d={`M50,50 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text style={{ fontSize: 8.6, letterSpacing: '0.18em', textTransform: 'uppercase', fill: 'currentColor' }}>
          <textPath href={`#${uid}c`} textLength={2 * Math.PI * r - 2} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children}
    </span>
  )
}

/** Native horizontal scroller (touch, trackpad, keyboard) with mouse drag-to-throw layered on top. */
export function DragRail({ as = 'ul', children, className, label, onProgress }: { as?: 'ul' | 'ol' | 'div'; children: ReactNode; className?: string; label: string; onProgress?: (p: number) => void }) {
  const ref = useRef<HTMLElement>(null)
  const progress = useRef(onProgress)
  useEffect(() => {
    progress.current = onProgress
  }, [onProgress])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let down = false
    let moved = false
    let startX = 0
    let startLeft = 0
    let lastX = 0
    let lastT = 0
    let v = 0
    const report = () => {
      const max = el.scrollWidth - el.clientWidth
      progress.current?.(max > 0 ? el.scrollLeft / max : 0)
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true
      moved = false
      startX = lastX = e.clientX
      startLeft = el.scrollLeft
      lastT = performance.now()
      v = 0
      gsap.killTweensOf(el)
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) {
        moved = true
        el.dataset.dragging = 'true'
      }
      el.scrollLeft = startLeft - dx
      const now = performance.now()
      v = (e.clientX - lastX) / Math.max(1, now - lastT)
      lastX = e.clientX
      lastT = now
    }
    const onUp = () => {
      if (!down) return
      down = false
      delete el.dataset.dragging
      if (!prefersReducedMotion() && Math.abs(v) > 0.05) gsap.to(el, { scrollLeft: el.scrollLeft - v * 420, duration: 1.1, ease: 'expo.out' })
    }
    const onClick = (e: MouseEvent) => {
      if (!moved) return
      e.preventDefault()
      e.stopPropagation()
      moved = false
    }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('scroll', report, { passive: true })
    report()
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('scroll', report)
    }
  }, [])

  return createElement(
    as,
    {
      ref,
      className,
      'aria-label': label,
      tabIndex: 0,
      'data-lenis-prevent-horizontal': '',
      style: { display: 'flex', overflowX: 'auto', overscrollBehaviorX: 'contain', scrollbarWidth: 'none', cursor: 'grab', userSelect: 'none' },
    },
    children,
  )
}

type Step = { step: string; title: string; text: string }
const W = 120
const buildPath = (h: number) => {
  const amp = 34
  const turns = Math.max(2, Math.round(h / 260))
  const seg = h / turns
  let d = `M${W / 2},0`
  for (let i = 0; i < turns; i += 1) {
    const y0 = i * seg
    const dir = i % 2 === 0 ? 1 : -1
    d += ` C${W / 2 + amp * dir},${y0 + seg * 0.33} ${W / 2 + amp * dir},${y0 + seg * 0.66} ${W / 2},${y0 + seg}`
  }
  return d
}

/** A capsule travels down a drawn path and each step lights up as it is reached. Stays a plain ordered list for assistive tech. */
export function DosageTimeline({ steps, className, track = 'rgba(0,0,0,0.12)', line = '#F26A21', capsule = ['#F26A21', '#FFFFFF'], onStep }: { steps: Step[]; className?: string; track?: string; line?: string; capsule?: [string, string]; onStep?: (index: number) => void }) {
  const report = useRef(onStep)
  useEffect(() => {
    report.current = onStep
  }, [onStep])
  const root = useRef<HTMLDivElement>(null)
  const [h, setH] = useState(0)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      const el = root.current
      if (!el || !h) return
      const items = el.querySelectorAll<HTMLElement>('[data-step]')
      if (prefersReducedMotion()) {
        items.forEach((i) => (i.dataset.on = 'true'))
        return
      }
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: 0.8 } })
        .fromTo('[data-draw]', { drawSVG: '0%' }, { drawSVG: '100%' }, 0)
        .to('[data-capsule]', { motionPath: { path: '[data-route]', align: '[data-route]', alignOrigin: [0.5, 0.5], autoRotate: 90 } }, 0)
      items.forEach((item, i) =>
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          onEnter: () => {
            item.dataset.on = 'true'
            report.current?.(i)
          },
          onLeaveBack: () => {
            item.dataset.on = 'false'
            report.current?.(Math.max(0, i - 1))
          },
        }),
      )
    },
    { scope: root, dependencies: [h], revertOnUpdate: true },
  )

  const d = h ? buildPath(h) : ''
  return (
    <div ref={root} className={className} style={{ position: 'relative' }}>
      <svg aria-hidden="true" width={W} height={h || 1} viewBox={`0 0 ${W} ${h || 1}`} style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible', pointerEvents: 'none' }}>
        {d ? (
          <>
            <path d={d} fill="none" stroke={track} strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" />
            <path data-route d={d} fill="none" stroke="none" />
            <path data-draw d={d} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" />
            <g data-capsule>
              <g transform="translate(-11 -24)">
                <rect x="0" y="0" width="22" height="48" rx="11" fill={capsule[1]} stroke={line} strokeWidth="1.5" />
                <path d="M0 24 V11 a11 11 0 0 1 22 0 V24 Z" fill={capsule[0]} />
                <rect x="5" y="6" width="3" height="12" rx="1.5" fill="#fff" opacity="0.55" />
              </g>
            </g>
          </>
        ) : null}
      </svg>
      <ol style={{ listStyle: 'none', margin: 0, paddingLeft: W + 16, display: 'grid' }}>
        {steps.map((s) => (
          <li key={s.step} data-step data-on="false">
            <span data-step-num>{s.step}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Scroll-stacked cards. Children must be `position: sticky`; as each next card slides over, the buried one recedes. */
export function StackCards({ as = 'div', children, className, depth = 0.05 }: { as?: 'div' | 'ol' | 'ul'; children: ReactNode; className?: string; depth?: number }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const cards = Array.from(el.children) as HTMLElement[]
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        if (getComputedStyle(card).position !== 'sticky') return
        gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
          scale: 1 - depth * Math.min(cards.length - 1 - i, 3),
          filter: 'brightness(0.9)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`, scrub: true, invalidateOnRefresh: true },
        })
      })
    },
    { scope: ref },
  )
  return createElement(as, { ref, className }, children)
}

const PX_COLS = 16
const PX_ROWS = 10

/** Entrance transition on every in-version route change. 'blocks' cuts in hard steps, 'iris' fades from the centre, 'pixels' dissolves a grid of squares shaded from `color` to `accent`. */
export function PageCurtain({ color, accent = color, variant = 'blocks' }: { color: string; accent?: string; variant?: 'blocks' | 'iris' | 'pixels' }) {
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useIsoLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const mark = el.querySelector('img')
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() })
    tl.set(el, { display: 'grid', clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 })
    if (variant === 'pixels') tl.set(el.querySelectorAll('[data-px] > span'), { scale: 1.02 })
    tl.fromTo(mark, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'expo.out' })
    if (variant === 'pixels')
      tl.to(mark, { opacity: 0, duration: 0.2 }, '+=0.05').to(
        el.querySelectorAll('[data-px] > span'),
        { scale: 0, duration: 0.3, ease: 'power2.in', stagger: { grid: [PX_ROWS, PX_COLS], from: 'random', amount: 0.45 } },
        '<',
      )
    else if (variant === 'blocks') tl.to(el, { clipPath: 'inset(0% 0% 50% 0%)', duration: 0.12, ease: 'steps(1)' }, '+=0.05').to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.12, ease: 'steps(1)' })
    else tl.to(el, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, '+=0.05')
    tl.set(el, { display: 'none' })
    return () => {
      tl.kill()
    }
  }, [pathname, variant])

  return (
    <div ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 9990, display: 'none', placeItems: 'center', background: variant === 'pixels' ? 'transparent' : color, pointerEvents: 'none' }}>
      {variant === 'pixels' ? (
        <div data-px="" style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: `repeat(${PX_COLS}, 1fr)`, gridTemplateRows: `repeat(${PX_ROWS}, 1fr)` }}>
          {Array.from({ length: PX_COLS * PX_ROWS }, (_, i) => (
            <span key={i} style={{ background: `color-mix(in oklab, ${color}, ${accent} ${Math.round(((i % PX_COLS) / (PX_COLS - 1)) * 100)}%)` }} />
          ))}
        </div>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- official raster mark */}
      <img src="/brand/hrv-mark.png" alt="" width={174} height={61} style={{ position: 'relative' }} />
    </div>
  )
}

/** Decorative pointer follower for fine pointers; the native cursor stays visible. */
export function Cursor({ color }: { color: string }) {
  const dot = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => setEnabled(finePointer() && !prefersReducedMotion()), [])

  useEffect(() => {
    const el = dot.current
    if (!enabled || !el) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })
    gsap.set(el, { opacity: 0 })
    let seen = false
    const move = (e: PointerEvent) => {
      if (!seen) {
        seen = true
        gsap.set(el, { x: e.clientX, y: e.clientY })
        gsap.to(el, { opacity: 1, duration: 0.3 })
      }
      xTo(e.clientX)
      yTo(e.clientY)
      el.dataset.active = (e.target as HTMLElement | null)?.closest('a, button, [data-cursor]') ? 'true' : 'false'
    }
    const hide = () => gsap.to(el, { opacity: 0, duration: 0.3 })
    const show = () => gsap.to(el, { opacity: 1, duration: 0.3 })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    document.addEventListener('pointerenter', show)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      document.removeEventListener('pointerenter', show)
    }
  }, [enabled])

  if (!enabled) return null
  return <div ref={dot} aria-hidden="true" data-cursor-block="" style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9998, translate: '-50% -50%', ['--cursor' as string]: color } as CSSProperties} />
}

/** Staggered fade and rise of children as the container scrolls into view. */
export function Reveal({ as = 'div', children, className, y = 48, stagger = 0.1, selector, id }: { as?: ElementType; children: ReactNode; className?: string; y?: number; stagger?: number; selector?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const targets = selector ? el.querySelectorAll(selector) : el.children
      if (!targets.length) return
      gsap.from(targets, { y, opacity: 0, duration: 1.2, stagger, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
    },
    { scope: ref },
  )
  return createElement(as, { ref, className, id }, children)
}

/** Words brighten one by one as the text scrolls through the viewport. */
export function ScrubWords({ as = 'p', children, className, id, dim = 0.18 }: { as?: ElementType; children: string; className?: string; id?: string; dim?: number }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const words = el.querySelectorAll('[data-w]')
      gsap.fromTo(words, { opacity: dim }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    },
    { scope: ref },
  )
  return createElement(
    as,
    { ref, className, id },
    <span style={visuallyHidden}>{children}</span>,
    children.split(' ').map((w, i) => (
      <span key={i} data-w aria-hidden="true">
        {w}{' '}
      </span>
    )),
  )
}

const visuallyHidden: CSSProperties = { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }
