import type { Metadata } from 'next'
import { StudioInvestors } from '@/versions/studio/pages-company'

export const metadata: Metadata = { title: 'Investor relations', alternates: { canonical: '/investor-relations/' } }

export default function Page() {
  return <StudioInvestors />
}
