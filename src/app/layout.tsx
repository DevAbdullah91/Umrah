import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joyland Travel & Tours — Sacred Journeys, Visas & Global Tours",
  description:
    "Explore Hajj & Umrah packages, visa services, overseas employment, and international & domestic tours with Joyland Travel & Tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Rubik:wght@400;500;600;700;800&family=Satisfy&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-white text-[#100c08] font-['Rubik',sans-serif] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
