import type { Metadata } from "next";
import { Alegreya, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-alegreya",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vasant Kunj Planning Consultants - Architectural Excellence",
  description:
    "Innovative architectural solutions with 25 years of experience. Specializing in Commercial Spaces, Hospitality Design, Educational Spaces, and Heritage Conservation in Greater Kailash, Delhi NCR.",
  keywords:
    "architecture, planning consultants, commercial design, hospitality design, educational spaces, heritage conservation, Delhi NCR, Greater Kailash",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${alegreya.variable} ${lato.variable} font-body antialiased bg-white text-gray-900`}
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
