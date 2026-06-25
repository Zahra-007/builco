import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'BuildCo | Construction & Land Development',
    template: '%s | BuildCo Construction',
  },
  description:
    'Professional construction, land development, and project management services. Quality built on trust.',
  keywords: [
    'construction company',
    'land development',
    'building contractor',
    'project management',
    'real estate development',
  ],
  openGraph: {
    title: 'BuildCo | Construction & Land Development',
    description: 'Professional construction and land development services.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
