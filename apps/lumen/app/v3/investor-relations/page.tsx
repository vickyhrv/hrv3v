import type { Metadata } from 'next'
import { AlphaInvestors } from '@/versions/alpha/pages-company'

export const metadata: Metadata = { title: 'Investor relations', alternates: { canonical: '/investor-relations/' } }

export default function Page() {
  return <AlphaInvestors />
}
