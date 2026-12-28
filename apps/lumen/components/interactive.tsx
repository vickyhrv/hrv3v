'use client'

import Link from 'next/link'
import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { Item, Post, Product } from '@hrv/core/content'
import { formatDate, postHref } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { DosageTimeline, DrawLines, Flip, gsap, HoverPreview, prefersReducedMotion, refreshScroll, useGSAP, useScrollStep, useScrollTo } from '@hrv/core/motion'
import { LocalTime, Picture } from '@hrv/core/ui'
import { editorialPool, postPreviewIndex } from '@/lib/post-art'
import { Arrow } from './Arrow'
import { AMBER, ORANGE, useDark } from './theme'

const pad = (n: number) => String(n).padStart(2, '0')

/** Capsule path with a sticky photo that changes with the active step. */
export function CapsulePath({ id, kicker, title, lead, steps, images, cta }: { id: string; kicker: string; title: string; lead: string; steps: Item[]; images: ImageName[]; cta?: { href: string; label: string } }) {
  const [active, setActive] = useState(0)
  const dark = useDark()
  const list = useMemo(() => steps.map((s, i) => ({ step: pad(i + 1), title: s.title, text: s.text })), [steps])
  return (
    <section className="section wrap capsule-path" aria-labelledby={id}>
      <div className="cp-side">
        <span className="kicker">{kicker}</span>
        <h2 id={id} className="h2">
          {title}
        </h2>
        <p className="body">{lead}</p>
        <div className="cp-media">
          {images.map((img, i) => (
            <div key={img + i} className="cp-layer" data-on={i === active}>
              <Picture name={img} sizes="(min-width: 900px) 40vw, 1px" alt="" />
            </div>
          ))}
          <span className="cp-count num">
            {pad(active + 1)} / {pad(steps.length)} · {steps[active].title}
          </span>
        </div>
        {cta ? (
          <Link className="link" href={cta.href}>
            {cta.label}
          </Link>
        ) : null}
      </div>
      <DosageTimeline className="cp-line" steps={list} onStep={setActive} track={dark ? 'rgba(255,255,255,0.22)' : 'rgba(16,18,20,0.22)'} line={ORANGE} capsule={[ORANGE, AMBER]} />
    </section>
  )
}

export type Panel = { id: string; tag: string; title: string; text: string; image: ImageName; href?: string; meta?: string }

/** Row of photo panels; the hovered or focused one expands. */
export function ExpandPanels({ items, onPick, picked }: { items: Panel[]; onPick?: (id: string) => void; picked?: string }) {
  const [hover, setHover] = useState<string | null>(null)
  const open = hover ?? (picked && items.some((i) => i.id === picked) ? picked : items[0].id)
  return (
    <ul className="xp" onPointerLeave={() => setHover(null)}>
      {items.map((p, i) => {
        const body = (
          <>
            <Picture className="xp-img" name={p.image} sizes="(min-width: 900px) 50vw, 100vw" alt="" />
            <span className="xp-top">
              <span className="num">{pad(i + 1)}</span>
              {p.meta ? <span>{p.meta}</span> : null}
            </span>
            <span className="xp-body">
              <span className="xp-tag">{p.tag}</span>
              <span className="xp-title">{p.title}</span>
              <span className="xp-text">{p.text}</span>
            </span>
          </>
        )
        return (
          <li key={p.id} data-open={open === p.id} onPointerEnter={() => setHover(p.id)} onFocus={() => setHover(p.id)}>
            {onPick ? (
              <button type="button" className="xp-panel" aria-pressed={picked === p.id} onClick={() => onPick(p.id)} data-cursor="Filter">
                {body}
              </button>
            ) : (
              <Link className="xp-panel" href={p.href ?? '#'} data-cursor="View">
                {body}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** Pinned photo with numbered hotspots that advance on scroll or click. */
export function Hotspots({ id, kicker, title, image, points, spots }: { id: string; kicker: string; title: string; image: ImageName; points: Item[]; spots: [number, number][] }) {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useScrollStep(ref, points.length)
  return (
    <section ref={ref} className="hotspots" aria-labelledby={id}>
      <div className="wrap hs-grid">
        <div className="hs-copy">
          <span className="kicker">{kicker}</span>
          <h2 id={id} className="h2">
            {title}
          </h2>
          <ol className="hs-list">
            {points.map((p, i) => (
              <li key={p.title} data-on={i === step}>
                <button type="button" onClick={() => setStep(i)} aria-pressed={i === step}>
                  <span className="num">{pad(i + 1)}</span>
                  {p.title}
                </button>
                <p className="body">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="hs-media">
          <div className="hs-zoom">
            <Picture name={image} sizes="(min-width: 900px) 55vw, 100vw" />
          </div>
          {spots.map(([x, y], i) => (
            <button key={i} type="button" className="hs-spot" data-on={i === step} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setStep(i)} aria-label={points[i].title}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

const cats: { id: Product['category']; title: string; text: string; image: ImageName }[] = [
  { id: 'APIs', title: 'Active ingredients', text: 'Active pharmaceutical ingredients for your next filing or supply programme.', image: 'labGlassware' },
  { id: 'Pellets', title: 'Pellets', text: 'Duloxetine pellets, supplied under the same dossier and the same team.', image: 'blister' },
  { id: 'IV therapy', title: 'IV therapy', text: 'Choline chloride, inositol and NAD+ for IV therapy programmes.', image: 'dosageForms' },
]

const onHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const readHash = () => window.location.hash

/** Product catalogue whose cards glide into place when filtered. */
export function Catalogue({ products }: { products: Product[] }) {
  const hash = useSyncExternalStore(onHash, readHash, () => '')
  const [query, setQuery] = useState('')
  const [chosen, setChosen] = useState<string | null>(null)
  const category = chosen ?? cats.find((c) => `#${encodeURIComponent(c.id)}` === hash)?.id ?? 'All'
  const q = query.trim().toLowerCase()
  const grid = useRef<HTMLUListElement>(null)
  const state = useRef<Flip.FlipState | null>(null)
  const running = useRef<gsap.core.Timeline | null>(null)
  const scrollTo = useScrollTo()

  const capture = () => {
    if (!grid.current || prefersReducedMotion()) return
    running.current?.progress(1)
    state.current = Flip.getState(grid.current.children)
  }

  useLayoutEffect(() => {
    const s = state.current
    state.current = null
    if (!s || !grid.current) return
    running.current = Flip.from(s, {
      targets: grid.current.children,
      duration: 0.65,
      ease: 'power3.inOut',
      absolute: true,
      stagger: 0.01,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.55, clearProps: 'opacity' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.3 }),
      onComplete: () => {
        running.current = null
        refreshScroll()
      },
    })
  }, [category, q])

  useEffect(() => () => void running.current?.kill(), [])

  const shown = products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(q))
  const pick = (c: string) => {
    if (c === category) return
    capture()
    setChosen(c)
  }

  return (
    <>
      <ExpandPanels
        items={cats.map((c) => ({ id: c.id, tag: c.id, title: c.title, text: c.text, image: c.image, meta: `${products.filter((p) => p.category === c.id).length} listed` }))}
        picked={category}
        onPick={(id) => {
          pick(id)
          scrollTo(document.getElementById('catalogue'))
        }}
      />
      <div id="catalogue" className="browser catalogue">
        <div className="browser-controls">
          <label className="search">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search by molecule"
              value={query}
              onChange={(e) => {
                if (e.target.value.trim().toLowerCase() !== q) capture()
                setQuery(e.target.value)
              }}
            />
          </label>
          <div className="chips" role="group" aria-label="Filter by category">
            {['All', ...cats.map((c) => c.id)].map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => pick(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="browser-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'product' : 'products'}
        </p>
        <ul ref={grid} className="product-grid">
          {products.map((p) => (
            <li key={p.name} className="product-card" data-flip-id={p.name} data-tilt="6" data-cursor="Enquire" style={shown.includes(p) ? undefined : { display: 'none' }}>
              <span className="product-cat">{p.category}</span>
              <span className="product-name">{p.name}</span>
              <Link className="product-link" href={`/contact-us/?product=${encodeURIComponent(p.name)}`} aria-label={`Ask about ${p.name}`}>
                Ask about this product <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        {shown.length ? null : (
          <p className="empty">
            No product matches “{query}”. <Link href="/contact-us/">Ask us about it</Link>: we may be able to source it.
          </p>
        )}
      </div>
    </>
  )
}

/** THRIVE letters fly together on scroll; each letter reveals its principle. */
export function Thrive({ principles }: { principles: { letter: string; title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const letters = el.querySelectorAll('[data-letter]')
      const k = Math.min(1, window.innerWidth / 1200)
      gsap.from(letters, {
        x: (i: number) => (i - 2.5) * 120 * k,
        y: (i: number) => (i % 2 ? 160 : -160) * k,
        rotate: (i: number) => (i % 2 ? 40 : -40),
        opacity: 0,
        ease: 'power2.out',
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 35%', scrub: 0.6 },
      })
    },
    { scope: ref },
  )
  const p = principles[active]
  return (
    <div ref={ref} className="thrive-x">
      <div className="tx-letters" role="group" aria-label="THRIVE principles">
        {principles.map((item, i) => (
          <button key={item.letter} type="button" data-letter aria-pressed={i === active} aria-label={item.title} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span>{item.letter}</span>
          </button>
        ))}
      </div>
      <div className="tx-panel" key={p.letter} aria-live="polite">
        <span className="kicker num">
          {pad(active + 1)} / {pad(principles.length)}
        </span>
        <h3 className="h2">{p.title}</h3>
        <p className="lead">{p.text}</p>
      </div>
    </div>
  )
}

type Hub = { city: string; role: string; tz: string; x: number; y: number; label: 'l' | 'r' | 't' | 'b' }
const hubs: Hub[] = [
  { city: 'Hyderabad', role: 'Global headquarters, Banjara Hills', tz: 'Asia/Kolkata', x: 840, y: 300, label: 't' },
  { city: 'Mumbai', role: 'India presence', tz: 'Asia/Kolkata', x: 770, y: 350, label: 'b' },
  { city: 'Dubai', role: 'Middle East presence', tz: 'Asia/Dubai', x: 660, y: 270, label: 'b' },
  { city: 'Hilzingen', role: 'Phatebo GmbH, Germany', tz: 'Europe/Berlin', x: 520, y: 190, label: 'b' },
  { city: 'Netherlands', role: 'European network', tz: 'Europe/Amsterdam', x: 470, y: 120, label: 't' },
  { city: 'United States', role: 'North American network', tz: 'America/New_York', x: 230, y: 190, label: 't' },
  { city: 'Mexico', role: 'North American network', tz: 'America/Mexico_City', x: 140, y: 320, label: 'b' },
]

/** Network diagram: routes draw out from Hyderabad; hovering a hub highlights its route. */
export function OfficeMap() {
  const [active, setActive] = useState(0)
  const home = hubs[0]
  const hx = home.x
  const hy = home.y
  const hub = hubs[active]
  return (
    <div className="omap">
      <DrawLines className="omap-canvas">
        <svg viewBox="0 0 1000 460" aria-hidden="true">
          <defs>
            <pattern id="omap-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" />
            </pattern>
          </defs>
          <rect width="1000" height="460" fill="url(#omap-dots)" />
          {hubs.slice(1).map((h, i) => {
            const { x, y } = h
            const lift = Math.min(150, Math.max(30, Math.abs(x - hx) * 0.25))
            return <path key={h.city} data-draw-line data-on={active === i + 1} d={`M${hx},${hy} Q${(hx + x) / 2},${Math.min(hy, y) - lift} ${x},${y}`} />
          })}
        </svg>
        {hubs.map((h, i) => (
          <button key={h.city} type="button" className={`omap-pin at-${h.label}`} data-on={i === active} style={{ left: `${h.x / 10}%`, top: `${(h.y / 460) * 100}%` }} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}>
            <i aria-hidden="true" />
            <span>{h.city}</span>
          </button>
        ))}
      </DrawLines>
      <div className="omap-card" key={hub.city} aria-live="polite">
        <span className="kicker">Local time</span>
        <LocalTime tz={hub.tz} className="omap-time num" />
        <h3 className="h3">{hub.city}</h3>
        <p className="body">{hub.role}</p>
      </div>
      <ul className="omap-list">
        {hubs.map((h, i) => (
          <li key={h.city}>
            <button type="button" aria-pressed={i === active} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span>{h.city}</span>
              <LocalTime tz={h.tz} className="num" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Searchable news archive with a cursor-following preview. */
export function Archive({ posts }: { posts: Pick<Post, 'slug' | 'kind' | 'title' | 'date'>[] }) {
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(12)
  const q = useDeferredValue(query.trim().toLowerCase())
  const list = posts.filter((p) => p.title.toLowerCase().includes(q))
  return (
    <>
      <div className="browser-controls">
        <label className="search">
          <span className="sr-only">Search the archive</span>
          <input type="search" placeholder="Search the archive" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <p className="browser-count" aria-live="polite">
          {list.length} {list.length === 1 ? 'story' : 'stories'}
        </p>
      </div>
      <HoverPreview className="archive" names={editorialPool} width={260} height={180}>
        {list.slice(0, limit).map((p) => (
          <li key={p.slug} data-preview={postPreviewIndex(p.slug, editorialPool.length)}>
            <Link href={postHref(p)}>
              <time dateTime={p.date ?? undefined}>{formatDate(p.date)}</time>
              <span>{p.title}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </HoverPreview>
      {list.length > limit ? (
        <button
          type="button"
          className="btn btn-ghost archive-more"
          onClick={() => {
            setLimit(list.length)
            requestAnimationFrame(refreshScroll)
          }}
        >
          Show all {list.length} stories
        </button>
      ) : null}
      {list.length ? null : <p className="empty">No story matches “{query}”.</p>}
    </>
  )
}

/** Sticky list of steps beside a photo stack that swaps as each step is read. */
export function ScrollStory({ steps, images }: { steps: Item[]; images: ImageName[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      el.querySelectorAll('[data-story]').forEach((s, i) =>
        gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && setActive(i) } }),
      )
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className="story">
      <div className="story-media">
        {images.map((img, i) => (
          <div key={img + i} className="cp-layer" data-on={i === active}>
            <Picture name={img} sizes="(min-width: 900px) 45vw, 100vw" alt="" />
          </div>
        ))}
        <span className="cp-count num">
          {pad(active + 1)} / {pad(steps.length)}
        </span>
      </div>
      <ol className="story-steps">
        {steps.map((s, i) => (
          <li key={s.title} data-story data-on={i === active}>
            <span className="kicker num">{pad(i + 1)}</span>
            <h3 className="h2">{s.title}</h3>
            <p className="lead">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
