import type { Metadata } from "next";
import { Bree_Serif, Muli } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const breeSerif = Bree_Serif({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const muli = Muli({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karan Mehta Interior Architects | Premium Architecture & Design",
  description:
    "Timeless architecture rooted in contextual sensitivity. Specializing in Interior Architecture, Landscape Architecture, Heritage Conservation, and Commercial Spaces in Defence Colony, Delhi NCR.",
  keywords:
    "architecture, interior design, landscape architecture, heritage conservation, commercial spaces, Delhi NCR, Defence Colony",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${breeSerif.variable} ${muli.variable} font-body antialiased bg-white dark:bg-dark-950`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
