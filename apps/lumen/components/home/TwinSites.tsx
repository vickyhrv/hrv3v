'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'

/** One filing feeding two real production sites; lines draw in as the section scrolls into view. */
export function TwinSites() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 45%', scrub: 0.6 } })
        tl.from('.ts-filing', { y: 24, autoAlpha: 0, ease: 'power2.out' })
          .fromTo('.ts-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none' }, '<0.2')
          .from('.ts-site', { clipPath: 'inset(100% 0% 0% 0% round 24px)', stagger: 0.15, ease: 'power3.out' }, '<0.3')
          .from('.ts-site picture', { scale: 1.08, stagger: 0.15, ease: 'power3.out' }, '<')
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="ts" aria-label="One HRV filing qualified at two manufacturing sites" role="img">
      <div className="ts-filing">
        {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
        <img src="/brand/hrv-mark.png" alt="" width={28} height={28} />
        <span>
          <strong>One HRV filing</strong>
          <small>Drug master file in HRV’s name</small>
        </span>
      </div>
      <svg className="ts-lines" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
        <path className="ts-line" pathLength={1} d="M200 0 C200 44, 100 36, 100 80" />
        <path className="ts-line" pathLength={1} d="M200 0 C200 44, 300 36, 300 80" />
      </svg>
      <figure className="ts-site">
        <Picture name="cleanroom" sizes="(min-width: 900px) 24vw, 46vw" />
        <figcaption>Site one</figcaption>
      </figure>
      <figure className="ts-site">
        <Picture name="cleanroomHood" sizes="(min-width: 900px) 24vw, 46vw" position="55% 50%" />
        <figcaption>Site two</figcaption>
      </figure>
    </div>
  )
}
