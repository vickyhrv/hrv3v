import type { Metadata } from 'next'
import { AlphaCulture } from '@/versions/alpha/pages-company'

export const metadata: Metadata = { title: 'People and culture', alternates: { canonical: '/people-and-culture/' } }

export default function Page() {
  return <AlphaCulture />
}
