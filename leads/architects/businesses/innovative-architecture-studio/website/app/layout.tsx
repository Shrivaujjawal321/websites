import type { Metadata } from "next";
import { Eczar, Quattrocento_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const eczar = Eczar({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700"],
});

const quattrocentoSans = Quattrocento_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Innovative Architecture Studio | Educational Spaces in Janakpuri | Architecture Firm",
  description: "Innovative Architecture Studio is a 15-year-old architecture firm in Janakpuri specializing in Educational Spaces and Interior Architecture. 129+ projects completed. Contact for free consultation.",
  keywords: "Janakpuri architects, educational spaces, interior architecture, architecture firm delhi, innovative architecture studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${eczar.variable} ${quattrocentoSans.variable} font-body antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
