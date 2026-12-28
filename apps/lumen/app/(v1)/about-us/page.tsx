import type { Metadata } from 'next'
import Link from 'next/link'
import { about, home } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { CountUp, HorizontalPin, ImageReveal, Parallax, ScrubText, SplitReveal, StackCards } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { Arrow, PageHero, Cards, CtaEnd, Head } from '@/components/blocks'
import { timeline } from '@/versions/content'

export const metadata: Metadata = { title: 'About us', description: about.title }

const pillarArt: ImageName[] = ['labCorridor', 'boardTeam', 'port', 'archGeometry']
const timelineArt: ImageName[] = ['lobby', 'solarFacility', 'capsuleTray', 'tyvekSample', 'ecoCampus']

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About HRV Pharma" title={about.title} image="chemist" />
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          {about.question}
        </SplitReveal>
        <ScrubText className="fire-text" text={about.answer} />
      </section>

      <section className="section-tight wrap" aria-labelledby="pillars-title">
        <Head kicker="Inside HRV" id="pillars-title" title="Four ways to know us." />
        <StackCards as="ul" className="stack-cards">
          {about.pillars.map((p, i) => (
            <li key={p.title} style={{ top: `calc(var(--header) + ${24 + i * 16}px)` }}>
              <Link href={p.href ?? '#'} className="stack-card" data-cursor="View">
                <div className="stack-copy">
                  <span className="kicker num">0{i + 1}</span>
                  <h3 className="h2">{p.title}</h3>
                  <p className="lead">{p.text}</p>
                  <span className="card-arrow">
                    <Arrow />
                  </span>
                </div>
                <div className={pillarArt[i] === 'macaws' ? 'stack-art is-white' : 'stack-art'}>
                  <Picture name={pillarArt[i]} sizes="(min-width: 900px) 50vw, 100vw" />
                </div>
              </Link>
            </li>
          ))}
        </StackCards>
      </section>

      <HorizontalPin className="hpin" labelledBy="journey-title">
        <div className="wrap">
          <Head kicker="Our journey" id="journey-title" title="How HRV took shape." />
          <div className="hbar" aria-hidden="true">
            <span data-hbar />
          </div>
        </div>
        <ol className="htrack" data-htrack>
          {timeline.map((t, i) => (
            <li key={t.year} className="hcard" data-tilt="4">
              <div className="hcard-art">
                <Picture name={timelineArt[i]} sizes="(min-width: 900px) 34vw, 80vw" />
              </div>
              <span className="hcard-mark">{t.year}</span>
              <p className="body">{t.text}</p>
            </li>
          ))}
        </ol>
      </HorizontalPin>

      <section className="section-tight wrap" aria-label="HRV in numbers">
        <div className="facts">
          {home.facts.map((f) => (
            <div key={f.label} className="fact">
              <p className="fact-value num">
                {f.prefix ? <span style={{ fontSize: '0.4em', letterSpacing: '-0.02em', marginRight: 8 }}>{f.prefix}</span> : null}
                <CountUp value={f.value} />
                {f.suffix ? <em>{f.suffix}</em> : null}
              </p>
              <p>{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap chapter-fire" aria-labelledby="team-title">
        <div className="stack">
          <SplitReveal as="h2" id="team-title" className="h2" by="lines">
            The HRV and NHG Pharma team
          </SplitReveal>
          <p className="lead">Colleagues from HRV Pharma and our subsidiary NHG Pharma at an industry exhibition.</p>
        </div>
        <ImageReveal className="fire-media" from="center">
          <Picture name="team" sizes="(min-width: 900px) 55vw, 100vw" />
        </ImageReveal>
      </section>
      <section className="section-tight wrap chapter-fire" aria-labelledby="macaws-title">
        <Parallax amount={6} style={{ borderRadius: 'var(--r-lg)', aspectRatio: '16 / 10', background: '#fff' }}>
          <Picture name="macaws" sizes="(min-width: 900px) 45vw, 100vw" style={{ background: '#fff' }} />
        </Parallax>
        <div className="stack">
          <SplitReveal as="h2" id="macaws-title" className="h2" by="lines">
            {about.macaws.title}
          </SplitReveal>
          <p className="lead">{about.macaws.text}</p>
          <Link className="link" href="/brand/">
            Meet Max and Luna
          </Link>
        </div>
      </section>
      <section className="section-tight wrap">
        <Head title="Our two subsidiaries" />
        <Cards items={about.subsidiaries} />
      </section>
      <CtaEnd title="See where we work." href="/global-offices/" label="Explore our global presence" />
    </>
  )
}
