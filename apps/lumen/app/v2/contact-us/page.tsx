import type { Metadata } from 'next'
import { StudioContact } from '@/versions/studio/pages-work'

export const metadata: Metadata = { title: 'Contact us', alternates: { canonical: '/contact-us/' } }

export default function Page() {
  return <StudioContact />
}
