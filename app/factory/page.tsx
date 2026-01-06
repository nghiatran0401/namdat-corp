import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Factory, Settings, Droplets, Thermometer, Search, Box } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Factory & Processing Technology | Nam Đạt Rubber",
  description:
    "Explore our 8-hectare world-class processing facility in Dak Nong Province. 15,000 tons annual capacity with advanced SVR 3L, SVR 10, and CV processing lines.",
  keywords: [
    "rubber factory",
    "rubber processing",
    "Dak Nong factory",
    "rubber manufacturing facility",
    "Vietnam rubber factory",
    "rubber production",
  ],
  openGraph: {
    title: "Our Factory & Processing Technology - Nam Đạt Rubber",
    description:
      "8-hectare world-class processing facility in Dak Nong Province. 15,000 tons annual capacity with advanced processing lines.",
    type: "website",
    url: "/factory",
    images: [
      {
        url: "/rubber-manufacturing-factory-machinery.jpg",
        width: 1200,
        height: 630,
        alt: "Nam Đạt Rubber Factory",
      },
    ],
  },
  alternates: {
    canonical: "/factory",
    languages: {
      "en-US": "/factory",
      "vi-VN": "/vi/factory",
    },
  },
}

const processSteps = [
  {
    title: "Raw Material Collection",
    description: "Latex and cup lump are collected from sustainable orchards daily.",
    icon: Droplets,
  },
  {
    title: "Cleaning & Rolling",
    description: "Raw rubber is preliminarily washed and rolled through high-precision rolling mills to remove impurities.",
    icon: Settings,
  },
  {
    title: "Shredding",
    description: "Advanced shredders create small nuggets, increasing surface area for efficient drying.",
    icon: Factory,
  },
  {
    title: "Controlled Thermal Drying",
    description: "Nuggets are dried in modern, temperature-controlled ovens to meet TCVN standards.",
    icon: Thermometer,
  },
  {
    title: "Quality Control",
    description:
      "On-site laboratory tests every batch for dirt content, ash, nitrogen before certification.",
    icon: Search,
  },
  {
    title: "Baling & Packaging",
    description: "Pure rubber is compressed into 33.33kg blocks and vacuum-sealed in PE bags.",
    icon: Box,
  },
]

export default function FactoryPage() {
  return (
    <main className="min-h-screen">
      <section className="relative h-[500px] flex items-center justify-center bg-black overflow-hidden">
        <Image
          src="/rubber-manufacturing-factory-machinery.jpg"
          alt="Nam Dat Rubber Processing Factory"
          fill
          sizes="100vw"
          className="object-cover opacity-50"
          priority
          quality={90}
        />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase">Production Process</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Combining 8 hectares of modern infrastructure with precision mechanical engineering.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Dak Nong Facility</h2>
            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl uppercase">Quality & Scale</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/5 rounded-3xl rotate-2"></div>
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/rubber-manufacturing-factory-machinery.jpg"
                  alt="Nam Dat Rubber Processing Factory in Dak Nong"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established in 2016, our factory in Village 1, Cu Knia Ward, Cu Jut District represents our
                commitment to industrial excellence.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">15,000t</p>
                  <p className="text-sm font-medium text-muted-foreground">Annual Capacity</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">8 ha</p>
                  <p className="text-sm font-medium text-muted-foreground">Total Area</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl font-bold uppercase">Processing Lifecycle</h2>
            <p className="text-lg text-muted-foreground">
              Our methodical approach to rubber processing ensures consistent technical properties.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <Card key={idx} className="border-none shadow-md">
                <CardContent className="p-8 space-y-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold">{step.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
