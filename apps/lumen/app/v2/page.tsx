import type { Metadata } from 'next'
import { StudioHome } from '@/versions/studio/Home'

export const metadata: Metadata = { title: { absolute: 'HRV Pharma · When a plant stops, supply shouldn’t' }, alternates: { canonical: '/' } }

export default function Page() {
  return <StudioHome />
}
