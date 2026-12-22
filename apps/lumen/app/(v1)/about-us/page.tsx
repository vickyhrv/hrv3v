import type { Metadata } from 'next'
import { about } from '@hrv/core/content'
import { ScrubText, Parallax, ImageReveal } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { PageHero, ItemList, Cards, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'About us', description: about.title }

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About HRV Pharma" title={about.title} image="chemist" />
      <section className="section wrap split">
        <h2 className="h2">{about.question}</h2>
        <ScrubText className="fire-text" text={about.answer} />
      </section>
      <section className="section-tight wrap">
        <ItemList items={about.pillars} />
      </section>
      <section className="section wrap chapter-fire" aria-labelledby="team-title">
        <div className="stack">
          <h2 id="team-title" className="h2">
            The HRV and NHG Pharma team
          </h2>
          <p className="lead">Colleagues from HRV Pharma and our subsidiary NHG Pharma at an industry exhibition.</p>
        </div>
        <ImageReveal className="fire-media" from="center">
          <div style={{ borderRadius: 'var(--r-lg)', overflow: 'hidden', aspectRatio: '5 / 4', maxWidth: 760 }}>
            <Picture name="team" sizes="(min-width: 900px) 760px, 100vw" />
          </div>
        </ImageReveal>
      </section>
      <section className="section wrap chapter-fire" aria-labelledby="macaws-title">
        <Parallax amount={6} style={{ borderRadius: 'var(--r-lg)', aspectRatio: '16 / 10', background: '#fff', maxWidth: 820 }}>
          <Picture name="macaws" sizes="(min-width: 900px) 820px, 100vw" style={{ background: '#fff' }} />
        </Parallax>
        <div className="stack">
          <h2 id="macaws-title" className="h2">
            {about.macaws.title}
          </h2>
          <p className="lead">{about.macaws.text}</p>
        </div>
      </section>
      <section className="section-tight wrap">
        <h2 className="h2" style={{ marginBottom: 40 }}>
          Our two subsidiaries
        </h2>
        <Cards items={about.subsidiaries} />
      </section>
      <CtaEnd title="See where we work." href="/global-offices/" label="Explore our global presence" />
    </>
  )
}
