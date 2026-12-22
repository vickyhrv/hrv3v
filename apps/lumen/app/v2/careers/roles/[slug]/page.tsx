import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRole, roles } from '@hrv/core/content'
import { StudioRole } from '@/versions/studio/pages-people'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => roles.map((r) => ({ slug: r.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = getRole((await params).slug)
  return role ? { title: role.title, description: role.summary, alternates: { canonical: `/careers/roles/${role.slug}/` } } : {}
}

export default async function Page({ params }: Params) {
  const role = getRole((await params).slug)
  if (!role) notFound()
  return <StudioRole role={role} />
}
