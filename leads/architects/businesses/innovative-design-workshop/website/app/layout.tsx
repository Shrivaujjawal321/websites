import type { Metadata } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
  display: "swap",
});

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  variable: "--font-alegreya-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovative Design Workshop | Landscape Architecture in Hauz Khas | Architecture Firm",
  description: "Innovative Design Workshop is a 10-year-old architecture firm in Hauz Khas specializing in Landscape Architecture and Urban Planning. 141+ projects completed. Contact for free consultation.",
  keywords: "Hauz Khas architects, landscape architecture, urban planning, sustainable architecture, commercial spaces, architecture firm delhi, innovative design workshop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${alegreya.variable} ${alegreyaSans.variable} font-alegreyaSans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
