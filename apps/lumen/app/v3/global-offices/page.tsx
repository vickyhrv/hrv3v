import type { Metadata } from 'next'
import { AlphaOffices } from '@/versions/alpha/pages-company'

export const metadata: Metadata = { title: 'Global offices', alternates: { canonical: '/global-offices/' } }

export default function Page() {
  return <AlphaOffices />
}
