'use client'

import { useRef } from 'react'
import { home } from '@hrv/core/content'
import { gsap, useGSAP, Lottie, type LottieName } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'

const icons: LottieName[] = ['twinSites', 'network', 'batchCheck', 'answer']

/** Pinned horizontal scroll through the four steps of the HRV model (desktop only). */
export function ModelStory() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      const track = section?.querySelector<HTMLElement>('.model-track')
      if (!section || !track) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.scrollWidth - section.clientWidth
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="model" aria-labelledby="model-title">
      <div className="model-head">
        <h2 id="model-title" className="h2" style={{ maxWidth: '16ch' }}>
          {home.model.title}
        </h2>
        <p className="lead">{home.model.lead}</p>
      </div>
      <ol className="model-track">
        {home.model.steps.map((s, i) => {
          const icon = icons[i]
          return (
            <li key={s.title} className="model-card">
              <div>
                <span className="step num">Step {i + 1} of 4</span>
                <h3 className="h3">{s.title}</h3>
              </div>
              <Lottie name={icon} className="lottie" label={`${s.title} animation`} accent="#F26A21" ink="#101214" />
              <p className="body">{s.text}</p>
            </li>
          )
        })}
        <li className="model-card is-media" aria-hidden="true">
          <Picture name="precision" sizes="(min-width: 900px) 720px, 88vw" />
        </li>
      </ol>
    </section>
  )
}
