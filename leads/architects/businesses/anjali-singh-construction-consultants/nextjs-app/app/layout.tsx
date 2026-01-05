import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Anjali Singh Construction Consultants - Premium Architecture",
  description: "Human-centric design focused on user experience. Specializing in Hospitality Design, Landscape Architecture, Sustainable Architecture, and Healthcare Architecture in Okhla, Delhi NCR.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
