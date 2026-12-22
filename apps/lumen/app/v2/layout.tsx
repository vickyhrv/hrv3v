import type { Metadata, Viewport } from 'next'
import { Fraunces, Instrument_Serif, Inter_Tight } from 'next/font/google'
import { Cursor, PageCurtain, SmoothScroll } from '@hrv/core/motion'
import { Header } from '@/versions/studio/Header'
import { Footer } from '@/versions/studio/Footer'
import '@/versions/studio/studio.css'

const poster = Fraunces({ subsets: ['latin'], axes: ['opsz'], variable: '--font-poster', display: 'swap' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' })
const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = { title: { default: 'HRV Pharma · Studio', template: '%s · HRV Pharma' } }
export const viewport: Viewport = { themeColor: '#fafaf7' }

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`s2 ${poster.variable} ${serif.variable} ${sans.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothScroll feel="snappy" anchorOffset={84}>
        <PageCurtain color="#ef5a24" accent="#f7931e" variant="pixels" />
        <Cursor color="#ef5a24" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </div>
  )
}
