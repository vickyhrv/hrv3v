import type { Metadata } from 'next'
import Link from 'next/link'
import { careersPage, culture, roles } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { DragRail, ScrubText, SplitReveal } from '@hrv/core/motion'
import { Picture, RoleBrowser } from '@hrv/core/ui'
import { PageHero, CtaEnd, Head } from '@/components/blocks'

export const metadata: Metadata = { title: 'Careers', description: careersPage.title }

const life: { image: ImageName; caption: string }[] = [
  { image: 'officeDesks', caption: 'Modern workspaces across our global teams' },
  { image: 'windowWorkspace', caption: 'Quiet focus beside open collaboration' },
  { image: 'colleagues', caption: 'Decisions made together' },
  { image: 'teamTable', caption: 'Working through complex problems as one team' },
  { image: 'officeLounge', caption: 'Spaces built for everyday conversation' },
  { image: 'openOffice', caption: 'A connected, welcoming workplace' },
]

export default function CareersPage() {
  return (
    <>
      <PageHero kicker="Careers" title={careersPage.title} image="glassBoardroom">
        <div className="hero-actions">
          <a href="#roles" className="btn btn-primary">
            View {roles.length} openings <span className="dot" aria-hidden="true" />
          </a>
        </div>
      </PageHero>
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          A single product brings different disciplines together.
        </SplitReveal>
        <ScrubText className="fire-text" text={careersPage.story} />
      </section>

      <section className="section-tight rail-sec" aria-labelledby="life-title">
        <div className="wrap">
          <Head kicker="Life at HRV" id="life-title" title="Work alongside people who ask why." lead={careersPage.life} />
        </div>
        <DragRail className="rail" label="Photos of life at HRV">
          {life.map((l, i) => (
            <li key={l.image} className="rail-item" data-cursor="Drag">
              <div className="rail-art">
                <Picture name={l.image} sizes="(min-width: 900px) 30vw, 75vw" />
              </div>
              <span className="kicker">{culture.principles[i].title}</span>
              <p>{l.caption}</p>
            </li>
          ))}
        </DragRail>
        <div className="wrap">
          <Link className="link" href="/people-and-culture/">
            Read about THRIVE
          </Link>
        </div>
      </section>

      <section id="roles" className="section-tight wrap" aria-labelledby="roles-title" style={{ scrollMarginTop: 96 }}>
        <Head id="roles-title" title="Open positions" />
        <RoleBrowser roles={roles} />
      </section>
      <CtaEnd title="Find your place at HRV." href="#roles" label="View open positions" />
    </>
  )
}
