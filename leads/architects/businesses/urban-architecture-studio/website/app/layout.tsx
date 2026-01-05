import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Urban Architecture Studio | Modern Contemporary Design",
  description: "Transforming Spaces with Modern Contemporary Design. Expert Landscape Architecture and Urban Planning services in Greater Kailash, Delhi NCR.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
