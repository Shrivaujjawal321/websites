import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Arjun Bhatia Planning Studio | Urban Planning & Sustainable Architecture",
  description: "Premium architecture and urban planning services in Delhi NCR. 14 years of excellence in sustainable design and innovative planning solutions.",
  keywords: "architecture, urban planning, sustainable architecture, Delhi NCR, Connaught Place",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
