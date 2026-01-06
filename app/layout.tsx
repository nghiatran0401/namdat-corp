import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react" // Added Suspense import

// Updated fonts to Inter for professional industrial look
const inter = Inter({ subsets: ["latin"] })
const robotoMono = Roboto_Mono({ subsets: ["latin"] })

// Updated metadata for Nam Dat Rubber company
export const metadata: Metadata = {
  title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer & Exporter",
  description:
    "Leading Vietnamese manufacturer and exporter of premium natural rubber products including SVR 3L, SVR 10, SVR 20, and RSS grades. Sustainable growth since 2008.",
  keywords: [
    "natural rubber",
    "SVR 3L",
    "SVR 10",
    "rubber manufacturer",
    "Vietnam rubber export",
    "RSS rubber",
    "sustainable rubber",
  ],
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer",
    description:
      "Leading Vietnamese manufacturer of premium natural rubber products. Exporting to 30+ countries worldwide.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Suspense fallback={<div className="h-20 w-full animate-pulse bg-muted/50" />}>
          <Navigation />
        </Suspense>
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
