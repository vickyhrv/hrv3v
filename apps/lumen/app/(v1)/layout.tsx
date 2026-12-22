import type { Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { SmoothScroll } from '@hrv/core/motion'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './globals.css'

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', axes: ['wdth'], display: 'swap' })

export const viewport: Viewport = { themeColor: '#f4f5f3' }

export default function LumenLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lumen ${instrument.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothScroll>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </div>
  )
}
