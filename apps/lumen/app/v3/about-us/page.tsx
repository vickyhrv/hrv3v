import type { Metadata } from 'next'
import { AlphaAbout } from '@/versions/alpha/pages-company'

export const metadata: Metadata = { title: 'About us', alternates: { canonical: '/about-us/' } }

export default function Page() {
  return <AlphaAbout />
}
