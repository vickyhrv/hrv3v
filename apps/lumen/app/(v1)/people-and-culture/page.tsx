import type { Metadata } from 'next'
import { culture } from '@hrv/core/content'
import { ImageTrail, SplitReveal } from '@hrv/core/motion'
import { PageHero, CtaEnd, Head } from '@/components/blocks'
import { Thrive } from '@/components/interactive'

export const metadata: Metadata = { title: 'People and culture', description: culture.intro }

export default function CulturePage() {
  return (
    <>
      <PageHero kicker="THRIVE culture" title={culture.title} lead={culture.intro} image="workspacePods" />
      <section className="section wrap thrive-sec" aria-labelledby="thrive-title">
        <Head kicker="THRIVE" id="thrive-title" title="Six principles for difficult moments." lead="Hover or tap a letter to read its principle." />
        <Thrive principles={culture.principles} />
        <ul className="sr-only">
          {culture.principles.map((p) => (
            <li key={p.letter}>
              {p.title}: {p.text}
            </li>
          ))}
        </ul>
      </section>
      <section className="trail-band" aria-labelledby="trail-title">
        <ImageTrail names={['workspacePods', 'officeDesks', 'windowWorkspace', 'colleagues', 'teamTable', 'officeLounge', 'openOffice', 'strategyRoom']} />
        <div className="wrap">
          <SplitReveal as="h2" id="trail-title" className="h1" by="words">
            People who ask why.
          </SplitReveal>
        </div>
      </section>
      <CtaEnd title="Work with us." href="/careers/" label="Explore careers" />
    </>
  )
}
