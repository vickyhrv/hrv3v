import type { Metadata } from 'next'
import { culture } from '@hrv/core/content'
import { Stagger } from '@hrv/core/motion'
import { PageHero, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'People and culture', description: culture.intro }

export default function CulturePage() {
  return (
    <>
      <PageHero kicker="THRIVE culture" title={culture.title} lead={culture.intro} image="colleagues" />
      <section className="section wrap">
        <h2 className="h2" style={{ marginBottom: 48 }}>
          Six principles for difficult moments
        </h2>
        <Stagger as="ul" className="thrive">
          {culture.principles.map((p) => (
            <li key={p.letter}>
              <span className="letter" aria-hidden="true">
                {p.letter}
              </span>
              <div>
                <h3 className="h3">{p.title}</h3>
                <p className="body" style={{ marginTop: 10 }}>
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </Stagger>
      </section>
      <CtaEnd title="Work with us." href="/careers/" label="Explore careers" />
    </>
  )
}
