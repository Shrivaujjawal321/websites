import type { Metadata } from "next";
import { Unna, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const unna = Unna({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-unna",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Modern Space Designers | Architectural Excellence in Defence Colony",
  description:
    "Modern Space Designers - 23 years of architectural excellence specializing in Residential Design and Educational Spaces in Defence Colony, Delhi NCR.",
  keywords:
    "architecture, residential design, educational spaces, defence colony, delhi, modern architecture",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${unna.variable} ${poppins.variable} font-poppins antialiased bg-white text-forest`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
