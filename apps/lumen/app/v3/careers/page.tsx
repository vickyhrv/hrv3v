import type { Metadata } from 'next'
import { AlphaCareers } from '@/versions/alpha/pages-people'

export const metadata: Metadata = { title: 'Careers', alternates: { canonical: '/careers/' } }

export default function Page() {
  return <AlphaCareers />
}
