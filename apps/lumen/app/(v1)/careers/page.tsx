import type { Metadata } from 'next'
import Link from 'next/link'
import { careersPage, roles } from '@hrv/core/content'
import { ScrubText } from '@hrv/core/motion'
import { RoleBrowser } from '@hrv/core/ui'
import { PageHero, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Careers', description: careersPage.title }

export default function CareersPage() {
  return (
    <>
      <PageHero kicker="Careers" title={careersPage.title} image="labCorridor">
        <div className="hero-actions">
          <a href="#roles" className="btn btn-primary">
            View {roles.length} openings <span className="dot" aria-hidden="true" />
          </a>
        </div>
      </PageHero>
      <section className="section wrap split">
        <h2 className="h2">A single product brings different disciplines together.</h2>
        <ScrubText className="fire-text" text={careersPage.story} />
      </section>
      <section id="roles" className="section-tight wrap" aria-labelledby="roles-title" style={{ scrollMarginTop: 96 }}>
        <h2 id="roles-title" className="h2" style={{ marginBottom: 32 }}>
          Open positions
        </h2>
        <RoleBrowser roles={roles} />
      </section>
      <section className="section-tight wrap">
        <p className="lead" style={{ maxWidth: '44ch' }}>
          {careersPage.life}{' '}
          <Link className="link" href="/people-and-culture/">
            Read about THRIVE
          </Link>
        </p>
      </section>
      <CtaEnd title="Find your place at HRV." href="#roles" label="View open positions" />
    </>
  )
}
