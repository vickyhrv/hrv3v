'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { home } from '@hrv/core/content'
import { gsap, useGSAP, SplitReveal } from '@hrv/core/motion'
import { Picture, Magnetic } from '@hrv/core/ui'

/** Full-bleed 4K photograph that scales down into a framed card as the story begins. */
export function HeroCinema() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=90%', scrub: 0.6, pin: true, anticipatePin: 1 } })
        tl.fromTo('.cine-frame', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(9% 4% 9% 4% round 32px)', ease: 'power2.inOut', duration: 1 }, 0)
          .fromTo('.cine-frame picture', { scale: 1.04 }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
          .to('.cine-copy', { autoAlpha: 0, ease: 'power1.in', duration: 0.32 }, 0)
          .fromTo('.cine-claim', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.34 }, 0.44)
      })
      gsap.from('.cine-actions > *, .cine-lead', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08, delay: 0.7, ease: 'power3.out' })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="cine" aria-labelledby="hero-title">
      <div className="cine-frame">
        <Picture name="flask" priority sizes="100vw" position="0% 40%" />
        <div className="cine-shade" aria-hidden="true" />
      </div>
      <div className="cine-stage wrap">
        <div className="cine-copy">
          <SplitReveal as="h1" id="hero-title" className="display cine-title" onScroll={false} by="lines" delay={0.15}>
            {home.hero.title}
          </SplitReveal>
          <p className="lead cine-lead">{home.hero.lead}</p>
          <div className="cine-actions">
            <Magnetic href="/contact-us/" className="btn btn-orange">
              Talk to our regulatory team
            </Magnetic>
            <Link href="/services/" className="btn btn-glass">
              How the model works
            </Link>
          </div>
        </div>
      </div>
      <div className="cine-claim" aria-hidden="false">
        <p className="cine-claim-inner h2">{home.hero.claim}</p>
      </div>
    </section>
  )
}
