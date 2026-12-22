import type { Metadata } from 'next'
import { StudioProducts } from '@/versions/studio/pages-work'

export const metadata: Metadata = { title: 'Products', alternates: { canonical: '/products/' } }

export default function Page() {
  return <StudioProducts />
}
