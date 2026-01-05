import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikram Malhotra Interior Architects | Premium Architecture in Gurugram",
  description: "Vikram Malhotra Interior Architects - Transforming Spaces with Modern Contemporary Design. 13 years of architectural excellence in Commercial Spaces and Urban Planning.",
  keywords: "architecture, interior design, commercial spaces, urban planning, Gurugram, DLF Phase 1, modern architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
