import type { Metadata } from 'next'
import { AlphaNewsroom } from '@/versions/alpha/pages-people'

export const metadata: Metadata = { title: 'Newsroom', alternates: { canonical: '/newsroom/' } }

export default function Page() {
  return <AlphaNewsroom />
}
