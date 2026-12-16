import type { Metadata, Viewport } from "next";
import { Geist, Inter, Manrope } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter-family",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope-family",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Creators.app — Get booked, get paid",
    template: "%s · Creators.app",
  },
  description:
    "Creators.app lets creators sell 1:1 video and voice calls to fans and brands, set their hours and prices, and approve every request.",
  applicationName: "Creators.app",
  openGraph: {
    type: "website",
    siteName: "Creators.app",
    title: "Creators.app — Get booked, get paid",
    description: "Sell 1:1 calls to fans and brands. You set the hours and prices — and approve every request.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#18171d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
