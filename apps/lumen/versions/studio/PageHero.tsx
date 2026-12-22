'use client'

import { useRef, type ReactNode } from 'react'
import type { ImageName } from '@hrv/core/images'
import { gsap, Parallax, prefersReducedMotion, useGSAP } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { Frame, Kicker, Lead, Wrap } from './ui'

type Props = {
  index: number
  of?: number
  eyebrow: string
  lines: ReactNode[]
  body?: string
  /** Photo that slides open inside the second title line. */
  pill?: ImageName
  image?: ImageName
  children?: ReactNode
}

/** Poster title whose second line opens a photo pill, then a rounded plate. */
export function PageHero({ index, of = 10, eyebrow, lines, body, pill, image, children }: Props) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el || prefersReducedMotion()) return
      const tl = gsap.timeline({ delay: 0.2 })
      tl.from(el.querySelectorAll('[data-line] > span'), { yPercent: 110, stagger: 0.08, duration: 1.1, ease: 'expo.out' })
      const p = el.querySelector('[data-pill]')
      if (p) tl.from(p, { width: 0, duration: 1.2, ease: 'expo.inOut' }, 0.35)
      tl.from(el.querySelectorAll('[data-fade]'), { opacity: 0, y: 16, stagger: 0.08 }, 0.6)
    },
    { scope: root },
  )

  return (
    <header ref={root} className="phero">
      <Wrap>
        <div className="row" data-fade>
          <Kicker>{eyebrow}</Kicker>
          <span className="count">
            {String(index).padStart(2, '0')} / {String(of).padStart(2, '0')}
          </span>
        </div>
        <h1 className="title">
          {lines.map((line, i) => (
            <span key={i} className="line" data-line>
              <span>
                {i === 1 && pill ? (
                  <span className="pillpic" data-pill aria-hidden="true">
                    <Picture name={pill} sizes="320px" priority alt="" />
                  </span>
                ) : null}
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className="foot-row" data-fade>
          {body ? <Lead>{body}</Lead> : <span />}
          {children ?? (
            <span className="scroll" aria-hidden="true">
              Scroll ↓
            </span>
          )}
        </div>
        {image ? (
          <Frame className="plate">
            <Parallax amount={10} style={{ position: 'absolute', inset: 0 }}>
              <Picture name={image} priority sizes="96vw" />
            </Parallax>
          </Frame>
        ) : null}
      </Wrap>
    </header>
  )
}
