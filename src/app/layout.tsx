import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kassapos - Smart GST Billing Software",
  description: "Premium GST billing software for modern retail, restaurants, and supermarkets. Easy to use POS software with cloud backup and WhatsApp invoicing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
