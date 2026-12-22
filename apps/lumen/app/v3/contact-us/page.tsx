import type { Metadata } from 'next'
import { AlphaContact } from '@/versions/alpha/pages-work'

export const metadata: Metadata = { title: 'Contact us', alternates: { canonical: '/contact-us/' } }

export default function Page() {
  return <AlphaContact />
}
