import type { Metadata } from 'next'
import { StudioCulture } from '@/versions/studio/pages-company'

export const metadata: Metadata = { title: 'People and culture', alternates: { canonical: '/people-and-culture/' } }

export default function Page() {
  return <StudioCulture />
}
