'use client'

import { useRef, useState } from 'react'
import type { Item, Person } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { gsap, prefersReducedMotion, useGSAP } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'

/** Portraits wipe in one after another; hovering lifts the role into an overlay. */
export function Portraits({ people }: { people: Person[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      el.querySelectorAll<HTMLElement>('.person').forEach((card, i) => {
        const tl = gsap.timeline({ delay: (i % 3) * 0.12, scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
        tl.fromTo(card.querySelector('.photo'), { clipPath: 'inset(100% 0% 0% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.3, ease: 'expo.inOut' })
          .fromTo(card.querySelector('picture'), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.3)
          .from(card.querySelectorAll('[data-meta]'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6)
      })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className="people portraits">
      {people.map((p, i) => {
        const lead = i === 0
        const role = lead ? `Founder and ${p.role}` : p.role
        return (
          <article key={p.name} className={lead ? 'person is-lead' : 'person'}>
            <div className="photo">
              <Picture name={p.image as ImageName} sizes={lead ? '(min-width: 900px) 33vw, 100vw' : '(min-width: 900px) 33vw, 50vw'} priority={lead} />
              <div className="role-overlay" aria-hidden="true">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{role}</strong>
              </div>
            </div>
            <div>
              <h2 className={lead ? 'h2' : 'person-name'} data-meta>
                {p.name}
              </h2>
              <p className={lead ? 'lead' : undefined} data-meta>
                {role}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

/** Three brand values; the chosen one recolours the stage and nudges the macaws. */
export function BrandValues({ values }: { values: Item[] }) {
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      gsap.fromTo('.bv-art picture', { rotate: -8, scale: 0.85 }, { rotate: 4, scale: 1.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
    },
    { scope: ref },
  )
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo('.bv-word span', { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.03, ease: 'expo.out' })
      gsap.fromTo('.bv-copy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
    },
    { scope: ref, dependencies: [active] },
  )
  const v = values[active]
  return (
    <div ref={ref} className="bv" data-tone={active}>
      <div className="bv-stage">
        <p className="bv-word" aria-hidden="true" key={v.title}>
          {v.title.split('').map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
        <div className="bv-art">
          <Picture name="macaws" sizes="(min-width: 900px) 40vw, 80vw" />
        </div>
      </div>
      <div className="bv-side">
        <div className="bv-tabs" role="group" aria-label="Brand values">
          {values.map((item, i) => (
            <button key={item.title} type="button" aria-pressed={i === active} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="num">0{i + 1}</span>
              {item.title}
            </button>
          ))}
        </div>
        <div className="bv-copy" aria-live="polite">
          <h3 className="h3">{v.title}</h3>
          <p className="lead">{v.text}</p>
        </div>
      </div>
    </div>
  )
}

/** Photo tiles that drift at different speeds and open into a mosaic. */
export function Mosaic({ tiles }: { tiles: { image: ImageName; label: string }[] }) {
  const ref = useRef<HTMLUListElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('.mosaic-tile', el)
        items.forEach((t, i) => {
          gsap.fromTo(t, { y: i % 2 ? 140 : 40 }, { y: i % 2 ? -80 : -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
        })
        gsap.fromTo(items.map((t) => t.firstElementChild), { clipPath: 'inset(18% 18% 18% 18% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: 0.6 } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <ul ref={ref} className="mosaic">
      {tiles.map((t) => (
        <li key={t.label} className="mosaic-tile">
          <div className="mosaic-art">
            <Picture name={t.image} sizes="(min-width: 900px) 30vw, 90vw" />
            <span>{t.label}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** A supply route that draws across Europe and lights each stop on the way. */
export function RouteLine({ stops }: { stops: Item[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 } })
      tl.fromTo('[data-route-line]', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1 }, 0)
      el.querySelectorAll('.rl-stop').forEach((s, i) => {
        tl.fromTo(s, { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, (i / stops.length) * 0.8)
      })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className="rl">
      <svg className="rl-svg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="rl-track" d="M0 60 C200 -20 400 140 600 60 S1000 -20 1200 60" />
        <path data-route-line className="rl-line" d="M0 60 C200 -20 400 140 600 60 S1000 -20 1200 60" />
      </svg>
      <ol className="rl-stops">
        {stops.map((s, i) => (
          <li key={s.title} className="rl-stop">
            <span className="rl-dot num">{i + 1}</span>
            <h3 className="h3">{s.title}</h3>
            <p className="body">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
