import type { Metadata } from "next";
import { Josefin_Sans, Source_Sans_Pro } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "next-themes";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  weight: ["300", "400", "500", "600", "700"],
});

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  variable: "--font-source",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vasant Vihar Planning Consultants | Hospitality Design in Pitampura | Architecture Firm",
  description: "Vasant Vihar Planning Consultants is a 14-year-old architecture firm in Pitampura specializing in Hospitality Design and Educational Spaces. 36+ projects completed. Contact for free consultation.",
  keywords: "Pitampura architects, hospitality design, educational spaces, landscape architecture, architecture firm delhi, vasant vihar planning consultants",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${josefin.variable} ${sourceSans.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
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
