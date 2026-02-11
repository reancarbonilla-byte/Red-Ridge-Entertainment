import type { Metadata } from 'next'
import './globals.css'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

export const metadata: Metadata = {
  title: {
    default: 'Red Ridge Entertainment | From the Studio to the Arena',
    template: '%s | Red Ridge Entertainment',
  },
  description:
    'Red Ridge Entertainment operates where talent meets execution. Music, motion picture, content delivery, publications, live events, talent, creative technology, and history.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Red Ridge Entertainment',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ridge-900 text-gray-100 antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
