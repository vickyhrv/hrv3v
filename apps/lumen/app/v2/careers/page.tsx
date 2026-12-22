import type { Metadata } from 'next'
import { StudioCareers } from '@/versions/studio/pages-people'

export const metadata: Metadata = { title: 'Careers', alternates: { canonical: '/careers/' } }

export default function Page() {
  return <StudioCareers />
}
