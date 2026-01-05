import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meera Bhatia Planning Studio | Sustainable Architecture in Malviya Nagar",
  description: "Meera Bhatia Planning Studio is a 17-year-old architecture firm in Malviya Nagar specializing in Sustainable Architecture and Commercial Spaces. 39+ projects completed.",
  keywords: "Malviya Nagar architects, sustainable architecture, commercial spaces, healthcare architecture, architecture firm delhi, meera bhatia planning studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
