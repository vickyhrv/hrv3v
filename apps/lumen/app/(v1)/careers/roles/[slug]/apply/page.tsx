import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { roles, getRole } from '@hrv/core/content'
import { Reveal, SplitReveal } from '@hrv/core/motion'
import { ApplicationForm } from '@hrv/core/ui'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => roles.map((r) => ({ slug: r.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = getRole((await params).slug)
  return role ? { title: `Apply for ${role.title}`, robots: { index: false } } : {}
}

export default async function ApplyPage({ params }: Params) {
  const role = getRole((await params).slug)
  if (!role) notFound()
  return (
    <section className="page-hero wrap">
      <Link className="back" href={`/careers/roles/${role.slug}/`}>
        Role description
      </Link>
      <div className="split" style={{ marginTop: 40 }}>
        <div className="stack">
          <SplitReveal as="h1" className="h1 is-long" onScroll={false} by="lines">
            Apply for this role
          </SplitReveal>
          <p className="h3">{role.title}</p>
          <p className="meta">
            <span>{role.department}</span>
            <span>{role.location}</span>
            <span>{role.type}</span>
          </p>
          <p className="body">Have your résumé ready as a PDF up to 3 MB. Include your current location, qualifications and experience.</p>
        </div>
        <Reveal className="form-panel">
          <ApplicationForm role={role.slug} />
        </Reveal>
      </div>
    </section>
  )
}
