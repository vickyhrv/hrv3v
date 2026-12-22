import type { Metadata } from 'next'
import { StudioOffices } from '@/versions/studio/pages-company'

export const metadata: Metadata = { title: 'Global offices', alternates: { canonical: '/global-offices/' } }

export default function Page() {
  return <StudioOffices />
}
