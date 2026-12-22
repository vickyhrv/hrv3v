import type { Metadata } from 'next'
import { AlphaProducts } from '@/versions/alpha/pages-work'

export const metadata: Metadata = { title: 'Products', alternates: { canonical: '/products/' } }

export default function Page() {
  return <AlphaProducts />
}
