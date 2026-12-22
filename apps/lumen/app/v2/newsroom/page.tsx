import type { Metadata } from 'next'
import { StudioNewsroom } from '@/versions/studio/pages-people'

export const metadata: Metadata = { title: 'Newsroom', alternates: { canonical: '/newsroom/' } }

export default function Page() {
  return <StudioNewsroom />
}
