import type { Metadata } from "next";
import { Gilda_Display, Questrial } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "next-themes";

const gildaDisplay = Gilda_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gilda",
});

const questrial = Questrial({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-questrial",
});

export const metadata: Metadata = {
  title: "Skyline Design Studio | Landscape Architecture & Heritage Conservation",
  description:
    "Skyline Design Studio - Landscape Architecture, Heritage Conservation in Nehru Place. 22 years of architectural excellence.",
  keywords: [
    "architecture",
    "landscape architecture",
    "heritage conservation",
    "Nehru Place",
    "Delhi NCR",
    "design studio",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${gildaDisplay.variable} ${questrial.variable}`} suppressHydrationWarning>
      <body className="bg-secondary text-accent antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
