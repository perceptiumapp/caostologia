import type { Metadata } from 'next'
import '../styles/theme-variables.css'
import '../styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import CookieConsent from '@/components/CookieConsent'

export const metadata: Metadata = {
  title: 'CAOSTOLOGIA — Ordem Filosófica e Iniciática Contemporânea',
  description: 'A Caostologia é uma ordem filosófica e iniciática contemporânea que ensina a transformar caos em método, lucidez e direção. Reorganize o caos interno. Conquiste soberania mental.',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col" style={{ backgroundColor: '#050505' }}>
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
