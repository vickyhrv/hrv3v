import type { Metadata } from 'next'
import type { Item } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { HorizontalPin, ScrubText, SplitReveal } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { Enquiry, Head, PageHero } from '@/components/blocks'

export const metadata: Metadata = { title: 'Our stories', description: 'How local requirements shape the way a medicine reaches people.' }

const stories: (Item & { image: ImageName })[] = [
  { title: 'Argentina', text: 'Supplying finished medicines directly to a public health system meant working back from government purchasing requirements to the records and delivery dates our partners could support.', image: 'cargoHarbor' },
  { title: 'United States & Europe', text: 'For partners entering regulated markets, HRV brought the manufacturing site into the filing process early so the evidence in the dossier reflected the way the product was made.', image: 'hplcCarousel' },
  { title: 'Middle East & North Africa', text: 'Local distributors and government partners helped us understand where registration rules differed and which channels could reach underserved areas.', image: 'dubaiSkyline' },
  { title: 'Animal health', text: 'Extending the portfolio to veterinary ingredients meant working with buyers on a different set of product specifications and market requirements.', image: 'animalClinic' },
]

export default function StoriesPage() {
  return (
    <>
      <PageHero kicker="Our stories" title="Across markets" lead="How local requirements shape the way a medicine reaches people." image="terminalMono" />
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          The same medicine can take different routes.
        </SplitReveal>
        <ScrubText className="fire-text" text="A product can have a manufacturer, a buyer and a clear clinical need, yet still be a long way from delivery. These are some of the gaps our teams have worked to close." />
      </section>
      <HorizontalPin className="hpin" labelledBy="markets-title">
        <div className="wrap">
          <Head kicker="Market stories" id="markets-title" title="Closing the gap." />
          <div className="hbar" aria-hidden="true">
            <span data-hbar />
          </div>
        </div>
        <ol className="htrack" data-htrack>
          {stories.map((s, i) => (
            <li key={s.title} className="hcard is-wide" data-tilt="3">
              <div className="hcard-art">
                <Picture name={s.image} sizes="(min-width: 900px) 45vw, 85vw" />
              </div>
              <span className="kicker num">0{i + 1}</span>
              <h3 className="h3">{s.title}</h3>
              <p className="body">{s.text}</p>
            </li>
          ))}
        </ol>
      </HorizontalPin>
      <Enquiry title="Talk through your market." text="Share the product and the destination so we can bring in the right team." topic="Our stories" />
    </>
  )
}
