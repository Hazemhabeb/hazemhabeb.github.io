import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { I18nProvider } from '@/lib/i18n'
import { SmoothScrollProvider } from '@/lib/lenis'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://hazemhabeb.github.io'),
  title: 'Hazem Habeb — iOS Engineer',
  description:
    'Freelance iOS engineer crafting native Swift and SwiftUI apps. Shipping to Egypt, Australia, Saudi Arabia, Iraq, the UAE, and Denmark.',
  keywords: [
    'iOS Engineer',
    'Swift',
    'SwiftUI',
    'MVVM',
    'Freelance iOS',
    'Mobile Developer',
    'Egypt',
  ],
  authors: [{ name: 'Hazem Habeb', url: 'https://hazemhabeb.github.io' }],
  creator: 'Hazem Habeb',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hazemhabeb.github.io',
    title: 'Hazem Habeb — iOS Engineer',
    description:
      'Freelance iOS engineer crafting native Swift and SwiftUI apps. Shipping to Egypt, Australia, Saudi Arabia, Iraq, the UAE, and Denmark.',
    siteName: 'Hazem Habeb',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Hazem Habeb — iOS Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hazem Habeb — iOS Engineer',
    description:
      'Freelance iOS engineer crafting native Swift and SwiftUI apps.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={inter.variable}>
      <body>
        <I18nProvider>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
