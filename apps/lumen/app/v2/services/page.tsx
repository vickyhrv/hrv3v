import type { Metadata } from 'next'
import { StudioServices } from '@/versions/studio/pages-work'

export const metadata: Metadata = { title: 'Services', alternates: { canonical: '/services/' } }

export default function Page() {
  return <StudioServices />
}
