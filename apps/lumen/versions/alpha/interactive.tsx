'use client'

import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { gsap, Lottie, Parallax, Reveal, ScrollTrigger, useGSAP, type LottieName } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { portfolio, process, timeline } from '../content'
import { Arrow, Btn, Display, Eyebrow, Fig, Hi, href, Lead, ORANGE, pad, Panel, Section, TITANIUM, Wrap } from './ui'

/** Horizontal milestone rail, pinned and scrubbed on wide screens; a plain list everywhere else. */
export function Milestones() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      const track = el?.querySelector<HTMLElement>('[data-track]')
      if (!el || !track) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth)
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
        gsap.fromTo(el.querySelector('[data-bar]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="rail" aria-labelledby="a3-timeline">
      <div className="rhead">
        <Wrap className="row">
          <Eyebrow>Milestones</Eyebrow>
          <h2 id="a3-timeline">
            One company, <Hi>one route.</Hi>
          </h2>
          <div className="rbar" aria-hidden="true">
            <span data-bar />
          </div>
        </Wrap>
      </div>
      <ol data-track className="track">
        {timeline.map((m, i) => (
          <li key={m.year}>
            <span className="i">
              {pad(i + 1)} / {pad(timeline.length)}
            </span>
            <h3>{m.year}</h3>
            <p>{m.text}</p>
            <div className="flag" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  )
}

const track = (e: PointerEvent<HTMLElement>) => {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Hairline grid whose cells carry an orange glow that follows the pointer. */
export function GlowGrid({ items }: { items: { title: string; text: string; icon: LottieName }[] }) {
  return (
    <Reveal as="ul" className="glow-grid" y={40}>
      {items.map((c, i) => (
        <li key={c.title} onPointerMove={track} data-lottie-hover>
          <span className="i">
            {pad(i + 1)} / {pad(items.length)}
          </span>
          <Lottie name={c.icon} accent={ORANGE} ink={TITANIUM} once size={72} />
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </Reveal>
  )
}

/** Product catalogue with a sticky index that follows the section in view. */
export function Catalogue({ cta }: { cta: ReactNode }) {
  const root = useRef<HTMLElement>(null)
  const list = portfolio.slice(0, 3)
  const [active, setActive] = useState(list[0].id)

  useGSAP(
    () => {
      list.forEach((p) => {
        const el = document.getElementById(p.id)
        if (!el) return
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && setActive(p.id) })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="sec t-graphite" aria-label="Product catalogue">
      <Wrap>
        <div className="cat">
          <nav aria-label="Categories" className="index">
            <p className="k">Index</p>
            <ol>
              {list.map((p, i) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} aria-current={active === p.id ? 'location' : undefined}>
                    <span>{pad(i + 1)}</span>
                    {p.title}
                  </a>
                </li>
              ))}
            </ol>
            {cta}
          </nav>
          <div className="list">
            {list.map((p, i) => (
              <article key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="item" data-lottie-hover>
                <Panel className="pic">
                  <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
                    <Picture name={p.image} sizes="(max-width: 900px) 92vw, 62vw" />
                  </Parallax>
                  <Fig>LOT {pad(i + 2)}</Fig>
                </Panel>
                <div className="ihead">
                  <Lottie name={p.icon} accent={ORANGE} ink={TITANIUM} once size={56} />
                  <div>
                    <p className="k">
                      {pad(i + 1)} — {p.tag === 'IV' ? 'IV therapy' : p.tag}
                    </p>
                    <h2 id={`${p.id}-h`}>{p.title}</h2>
                  </div>
                </div>
                <Lead>{p.body}</Lead>
                <table className="spec-sheet">
                  <caption className="sr-only">{p.title}: products in the current portfolio</caption>
                  <thead>
                    <tr>
                      <th scope="col">No.</th>
                      <th scope="col">Product</th>
                      <th scope="col">Enquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.items.map((it, k) => (
                      <tr key={it}>
                        <td className="n">{pad(k + 1)}</td>
                        <th scope="row">{it}</th>
                        <td className="d">
                          <a href={href(`/contact-us/?product=${encodeURIComponent(it)}`)}>
                            Ask <Arrow />
                            <span className="sr-only"> about {it}</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  )
}

/** Process steps joined by a line that draws as the row scrolls into view. */
export function Checkpoints({ title = 'Five', em = 'checkpoints.' }: { title?: string; em?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const line = root.current?.querySelector('[data-line]')
      if (!line) return
      gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 85%', end: 'top 35%', scrub: true } })
    },
    { scope: root },
  )

  return (
    <Section tone="graphite" labelledBy="a3-proc">
      <Wrap>
        <Eyebrow>How supply works</Eyebrow>
        <Display id="a3-proc" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
          {title} <Hi>{em}</Hi>
        </Display>
        <div ref={root} className="steps">
          <div className="sline" aria-hidden="true">
            <span data-line />
          </div>
          <Reveal as="ol" className="row" y={40}>
            {process.map((s) => (
              <li key={s.step}>
                <span className="dot" aria-hidden="true" />
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
        <div className="actions">
          <Btn to={href('/contact-us/')}>
            Start with one product <Arrow />
          </Btn>
        </div>
      </Wrap>
    </Section>
  )
}
