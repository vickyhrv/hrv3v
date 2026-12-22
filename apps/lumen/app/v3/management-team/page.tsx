import type { Metadata } from 'next'
import { AlphaLeadership } from '@/versions/alpha/pages-company'

export const metadata: Metadata = { title: 'Management team', alternates: { canonical: '/management-team/' } }

export default function Page() {
  return <AlphaLeadership />
}
