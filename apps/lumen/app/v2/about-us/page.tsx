import type { Metadata } from 'next'
import { StudioAbout } from '@/versions/studio/pages-company'

export const metadata: Metadata = { title: 'About us', alternates: { canonical: '/about-us/' } }

export default function Page() {
  return <StudioAbout />
}
