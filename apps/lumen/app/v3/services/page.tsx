import type { Metadata } from 'next'
import { AlphaServices } from '@/versions/alpha/pages-work'

export const metadata: Metadata = { title: 'Services', alternates: { canonical: '/services/' } }

export default function Page() {
  return <AlphaServices />
}
