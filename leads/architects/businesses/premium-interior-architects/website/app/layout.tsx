import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Interior Architects - Timeless Architecture in Karol Bagh",
  description: "Premium Interior Architects specializes in landscape architecture and residential design. 9 years of excellence in contextual, timeless architectural solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
