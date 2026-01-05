import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Anita Chopra Interior Architects - Sustainable Design Excellence",
  description: "Award-winning interior architecture firm in Rohini, Delhi NCR. Specializing in commercial spaces, interior architecture, heritage conservation, and residential design. 18 years of excellence with 88+ completed projects.",
  keywords: "interior architects, architecture firm, Rohini, Delhi NCR, sustainable design, commercial spaces, residential design, heritage conservation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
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
