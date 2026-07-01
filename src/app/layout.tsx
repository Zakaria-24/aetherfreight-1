import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ClientToaster from '@/components/layout/ClientToaster'
import FloatingButtons from '@/components/layout/FloatingButtons'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AetherFreight | Global Freight & Logistics Solutions',
  description:
    'Professional air freight, sea freight, door-to-door delivery and customs clearance. Real-time tracking. Instant shipping calculator.',
  keywords:
    'freight forwarding, air freight, sea freight, door to door delivery, shipping calculator, customs clearance Bangladesh',
  openGraph: {
    title: 'AetherFreight | Global Freight & Logistics Solutions',
    description:
      'Professional air freight, sea freight, door-to-door delivery and customs clearance. Real-time tracking. Instant shipping calculator.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
        <ClientToaster />
      </body>
    </html>
  )
}
