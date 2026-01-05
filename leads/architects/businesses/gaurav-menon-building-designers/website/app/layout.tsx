import type { Metadata } from "next";
import { Vollkorn, Cabin } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const vollkorn = Vollkorn({
  subsets: ["latin"],
  variable: "--font-vollkorn",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cabin = Cabin({
  subsets: ["latin"],
  variable: "--font-cabin",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gaurav Menon Building Designers | Hospitality Design in Saket | Architecture Firm",
  description:
    "Gaurav Menon Building Designers is a 20-year-old architecture firm in Saket specializing in Hospitality Design and Urban Planning. 103+ projects completed. Contact for free consultation.",
  keywords: [
    "Saket architects",
    "hospitality design",
    "urban planning",
    "landscape architecture",
    "architecture firm delhi",
    "gaurav menon building designers",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${vollkorn.variable} ${cabin.variable} font-cabin antialiased`}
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
