import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { PageCurtain, SmoothScroll } from '@hrv/core/motion'
import { Header } from '@/versions/alpha/Header'
import { Footer } from '@/versions/alpha/Footer'
import '@/versions/alpha/alpha.css'

const tech = Instrument_Sans({ subsets: ['latin'], variable: '--font-tech', display: 'swap' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false })
const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = { title: { default: 'HRV Pharma · Alpha', template: '%s · HRV Pharma' } }
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export default function AlphaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`a3 ${tech.variable} ${serif.variable} ${mono.variable} ${sans.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothScroll feel="glide" anchorOffset={120}>
        <PageCurtain color="#121110" accent="#ef5a24" variant="pixels" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </div>
  )
}
