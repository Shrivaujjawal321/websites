import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Creative Architect & Associates - Premium Architecture',
  description: 'Timeless architecture rooted in contextual sensitivity. Specializing in Residential Design, Educational Spaces, Heritage Conservation, and Healthcare Architecture in Green Park, Delhi NCR.',
  keywords: ['architecture', 'design', 'residential', 'commercial', 'Green Park', 'Delhi NCR'],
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
