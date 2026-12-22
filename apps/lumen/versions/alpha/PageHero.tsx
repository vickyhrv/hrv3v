'use client'

import { useRef, type ReactNode } from 'react'
import type { ImageName } from '@hrv/core/images'
import { gsap, prefersReducedMotion, useGSAP } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { Eyebrow, Lead, Panel, Wrap } from './ui'

type Props = {
  crumb: string
  eyebrow: string
  lines: ReactNode[]
  body: string
  image?: ImageName
  caption?: string
  specs?: { k: string; v: string }[]
  children?: ReactNode
}

/** Launch-page opener: breadcrumb, condensed title, spec sheet and a framed figure that settles as you scroll. */
export function PageHero({ crumb, eyebrow, lines, body, image, caption, specs, children }: Props) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el || prefersReducedMotion()) return
      gsap.from(el.querySelectorAll('[data-l] > span'), { yPercent: 105, stagger: 0.08, duration: 1.3, delay: 0.15, ease: 'expo.out' })
      gsap.from(el.querySelectorAll('[data-f]'), { opacity: 0, y: 14, stagger: 0.06, delay: 0.5 })
      const pic = el.querySelector('[data-pic]')
      if (pic) gsap.fromTo(pic, { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: pic.parentElement, start: 'top bottom', end: 'bottom 30%', scrub: true } })
    },
    { scope: root },
  )

  return (
    <header ref={root} className="phero">
      <Wrap>
        <p className="crumb" data-f>
          HRV Pharma <span aria-hidden="true">/</span> {crumb}
        </p>
        <div className="grid">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="title">
              {lines.map((l, i) => (
                <span key={i} data-l className="line">
                  <span>{l}</span>
                </span>
              ))}
            </h1>
          </div>
          <div className="side" data-f>
            <Lead>{body}</Lead>
            {specs ? (
              <dl className="specs">
                {specs.map((s) => (
                  <div key={s.k}>
                    <dt>{s.k}</dt>
                    <dd>{s.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {children}
          </div>
        </div>
        {image ? (
          <Panel as="figure" className="hfig">
            <div className="clip">
              <div data-pic className="pic">
                <Picture name={image} priority sizes="96vw" />
              </div>
            </div>
            {caption ? <figcaption>{caption}</figcaption> : null}
          </Panel>
        ) : null}
      </Wrap>
    </header>
  )
}
