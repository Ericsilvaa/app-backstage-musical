import type { Metadata, Viewport } from 'next'

import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Playfair_Display, IBM_Plex_Mono } from 'next/font/google'

// Initialize fonts
const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  weight: ["400","500","600","700"],
  variable: '--font-playfair'
})
const ibmPlexMono = IBM_Plex_Mono({ 
  subsets: ['latin'], 
  weight: ["300","400","500","600"],
  variable: '--font-ibm-mono'
})

export const metadata: Metadata = {
  title: 'Rumo ao Lar - Guia de Backstage',
  description: 'Guia de backstage do musical Rumo ao Lar - Coro Jovem PIB Fortaleza',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${ibmPlexMono.variable} bg-background`}>
      <body className="font-serif antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
