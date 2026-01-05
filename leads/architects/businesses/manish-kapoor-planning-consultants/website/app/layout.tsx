import type { Metadata } from "next";
import { Arvo, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const arvo = Arvo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-arvo",
  display: "swap",
});

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manish Kapoor Planning Consultants | Healthcare Architecture in Vasant Kunj",
  description: "Manish Kapoor Planning Consultants is a 18-year-old architecture firm in Vasant Kunj specializing in Healthcare Architecture and Hospitality Design. 30+ projects completed. Contact for free consultation.",
  keywords: "Vasant Kunj architects, healthcare architecture, hospitality design, architecture firm delhi, manish kapoor planning consultants",
  authors: [{ name: "Manish Kapoor Planning Consultants" }],
  openGraph: {
    title: "Manish Kapoor Planning Consultants | Architecture Firm Vasant Kunj",
    description: "Creating spaces that tell stories with 18+ years of architectural excellence in healthcare and hospitality design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${arvo.variable} ${lato.variable} font-lato antialiased`}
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
