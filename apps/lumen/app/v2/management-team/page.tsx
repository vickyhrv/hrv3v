import type { Metadata } from 'next'
import { StudioLeadership } from '@/versions/studio/pages-company'

export const metadata: Metadata = { title: 'Management team', alternates: { canonical: '/management-team/' } }

export default function Page() {
  return <StudioLeadership />
}
