import type { Metadata } from 'next'
import { Crimson_Pro, Red_Hat_Display } from 'next/font/google'
import './globals.css'

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  variable: '--font-crimson-pro',
  display: 'swap',
})

const redHatDisplay = Red_Hat_Display({
  subsets: ['latin'],
  variable: '--font-red-hat-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ritu Sharma Construction Consultants | Educational Spaces in Preet Vihar | Architecture Firm',
  description: 'Ritu Sharma Construction Consultants is a 16-year-old architecture firm in Preet Vihar specializing in Educational Spaces and Commercial Spaces. 122+ projects completed. Contact for free consultation.',
  keywords: ['Preet Vihar architects', 'educational spaces', 'commercial spaces', 'architecture firm delhi', 'ritu sharma construction consultants'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${crimsonPro.variable} ${redHatDisplay.variable}`}>
      <body className="font-body antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
