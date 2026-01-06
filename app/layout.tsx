import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react"
import { StructuredData } from "@/components/seo/structured-data"
import { organizationSchema } from "@/components/seo/structured-data"

// Updated fonts to Inter for professional industrial look
const inter = Inter({ subsets: ["latin"] })
const robotoMono = Roboto_Mono({ subsets: ["latin"] })

// Updated metadata for Nam Dat Rubber company
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://namdatrubber.com"),
  title: {
    default: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer & Exporter | Vietnam",
    template: "%s | Nam Đạt Rubber",
  },
  description:
    "Leading Vietnamese manufacturer and exporter of premium natural rubber products including SVR 3L, SVR 10, SVR 20, CV50, CV60, and Compound. TCVN 3769:2016 certified. 15,000 tons annual capacity. Exporting to 30+ countries worldwide.",
  keywords: [
    "natural rubber",
    "SVR 3L",
    "SVR 10",
    "SVR 20",
    "CV50",
    "CV60",
    "rubber manufacturer",
    "Vietnam rubber export",
    "natural rubber supplier",
    "TCVN 3769:2016",
    "rubber exporter",
    "sustainable rubber",
    "industrial rubber",
    "rubber blocks",
    "Vietnam rubber",
  ],
  authors: [{ name: "Nam Đạt Rubber" }],
  creator: "Nam Đạt Rubber",
  publisher: "Nam Đạt Rubber",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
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
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    siteName: "Nam Đạt Rubber",
    title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer & Exporter",
    description:
      "Leading Vietnamese manufacturer of premium natural rubber products. Exporting to 30+ countries worldwide. TCVN 3769:2016 certified.",
    url: "/",
    images: [
      {
        url: "/industrial-rubber-plantation-aerial-view.jpg",
        width: 1200,
        height: 630,
        alt: "Nam Đạt Rubber - Natural Rubber Plantation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer",
    description:
      "Leading Vietnamese manufacturer of premium natural rubber products. Exporting to 30+ countries worldwide.",
    images: ["/industrial-rubber-plantation-aerial-view.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "vi-VN": "/vi",
    },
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
        <StructuredData type="organization" data={organizationSchema} />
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
