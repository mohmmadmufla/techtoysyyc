import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TechToys – Mobile Repairs & Accessories | Calgary",
  description: "Expert repairs for phones, laptops, iPads & computers in Calgary. Screen replacement, battery, data recovery & more. Book online!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
