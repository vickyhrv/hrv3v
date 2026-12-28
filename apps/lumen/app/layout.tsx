import type { Metadata, Viewport } from 'next'
import { VersionSwitcher } from '@/components/VersionSwitcher'
import './base.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.HRV_ORIGIN ?? 'https://hrvpharma.com'),
  title: { default: 'HRV Pharma: the IP-led pharma company', template: '%s | HRV Pharma' },
  description: 'HRV holds the regulatory filings and oversees each batch its partners manufacture, with the same molecule filed at two qualified sites.',
  openGraph: { type: 'website', siteName: 'HRV Pharma', images: ['/img/cleanroom-1920.webp'] },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        {process.env.NEXT_PUBLIC_HRV_SITE !== 'production' && <VersionSwitcher />}
      </body>
    </html>
  )
}
