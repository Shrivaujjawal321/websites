import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Hauz Khas Design Associates | Residential Design in Model Town | Architecture Firm",
  description: "Hauz Khas Design Associates is a 20-year-old architecture firm in Model Town specializing in Residential Design and Urban Planning. 41+ projects completed. Contact for free consultation.",
  keywords: ["Model Town architects", "residential design", "urban planning", "sustainable architecture", "educational spaces", "architecture firm delhi", "hauz khas design associates"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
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
