import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ShuraaTax – UAE Tax & Accounting Experts",
    template: "%s | ShuraaTax",
  },
  description:
    "ShuraaTax provides VAT, Corporate Tax, Accounting, and Bookkeeping services in UAE with expert assistance.",
  keywords: [
    "UAE Tax",
    "VAT Registration",
    "Corporate Tax",
    "Bookkeeping",
    "Accounting Services",
    "ShuraaTax Dubai",
  ],
  authors: [{ name: "ShuraaTax Team", url: "https://shuraatax.com" }],
  creator: "Akash Kumar",
  metadataBase: new URL("https://your-vercel-deployment.vercel.app"),
  alternates: {
    canonical: "https://your-vercel-deployment.vercel.app",
  },
  openGraph: {
    title: "ShuraaTax – Tax & Accounting Experts in UAE",
    description:
      "Trusted tax and accounting services in UAE. VAT, corporate tax, bookkeeping, and more.",
    url: "https://your-vercel-deployment.vercel.app",
    siteName: "ShuraaTax",
    images: [
      {
        url: "/assets/shuraa_tax_logo_wg.webp",
        width: 1200,
        height: 630,
        alt: "ShuraaTax Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShuraaTax – UAE Tax Experts",
    description: "VAT, corporate tax, bookkeeping & accounting services in UAE.",
    images: ["/assets/shuraa_tax_logo_wg.webp"],
    creator: "https://x.com/shuraatax/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
