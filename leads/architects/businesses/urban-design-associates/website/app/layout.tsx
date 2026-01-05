import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Urban Design Associates - Premium Architecture in Defence Colony",
  description: "Transform spaces with traditional and modern architectural design. 9 years of excellence, 141+ projects completed. Based in Defence Colony, Delhi NCR.",
  keywords: "architecture, urban design, Defence Colony architects, residential design, commercial spaces, urban planning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
