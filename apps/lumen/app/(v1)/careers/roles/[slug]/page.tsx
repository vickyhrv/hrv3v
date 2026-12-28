import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { roles, getRole } from '@hrv/core/content'
import { Reveal, ScrollProgress, SplitReveal } from '@hrv/core/motion'
import { Magnetic } from '@hrv/core/ui'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => roles.map((r) => ({ slug: r.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = getRole((await params).slug)
  return role ? { title: `${role.title} | Careers`, description: role.summary } : {}
}

export default async function RolePage({ params }: Params) {
  const role = getRole((await params).slug)
  if (!role) notFound()
  return (
    <article className="page-hero wrap">
      <ScrollProgress />
      <Link className="back" href="/careers/#roles">
        All openings
      </Link>
      <SplitReveal as="h1" className="h1" onScroll={false} by="lines">
        {role.title}
      </SplitReveal>
      <p className="meta" style={{ marginTop: 24 }}>
        <span>{role.department}</span>
        <span>{role.location}</span>
        <span>{role.type}</span>
      </p>
      <div className="split section-tight" style={{ paddingBottom: 0 }}>
        <aside className="stack apply-panel">
          <span className="kicker">About this role</span>
          <p className="lead">{role.summary}</p>
          <Magnetic href={`/careers/roles/${role.slug}/apply/`} className="btn btn-orange">
            Apply for this role
          </Magnetic>
        </aside>
        <Reveal>
          <div className="prose" dangerouslySetInnerHTML={{ __html: role.body }} />
        </Reveal>
      </div>
    </article>
  )
}
