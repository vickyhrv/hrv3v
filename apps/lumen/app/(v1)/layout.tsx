import type { Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { LabelCursor, PageCurtain, ScrollKeeper, SmoothScroll, TiltField } from '@hrv/core/motion'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './globals.css'
import './motion.css'

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', axes: ['wdth'], display: 'swap' })

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f5f3' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
}

const themeBoot = `try{var t=localStorage.getItem('hrv-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}`

export default function LumenLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lumen ${instrument.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothScroll>
        <PageCurtain color="#ef5a24" accent="#f7931e" variant="pixels" />
        <LabelCursor />
        <TiltField />
        <ScrollKeeper />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </div>
  )
}
