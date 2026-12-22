import type { Metadata } from 'next'
import { AlphaHome } from '@/versions/alpha/Home'

export const metadata: Metadata = { title: { absolute: 'HRV Pharma · IP-led pharma' }, alternates: { canonical: '/' } }

export default function Page() {
  return <AlphaHome />
}
