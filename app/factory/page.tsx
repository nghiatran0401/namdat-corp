import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Factory, Settings, ShieldCheck, Droplets, Thermometer, Search, Box, Leaf } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Factory & Processing Technology | Nam Đạt Rubber",
  description:
    "Explore our 8-hectare world-class processing facility in Dak Nong Province. 15,000 tons annual capacity with advanced SVR 3L, SVR 10, and CV processing lines.",
}

const processSteps = [
  {
    title: "Raw Material Collection",
    description:
      "Latex and cup lump are collected from sustainable orchards daily. Initial DRC (Dry Rubber Content) testing ensures only high-quality raw materials enter our facility.",
    icon: Droplets,
  },
  {
    title: "Pre-cleaning & Shredding",
    description:
      "Raw rubber undergoes preliminary washing and mechanical shredding through high-precision rolling mills to remove impurities and homogenize the material.",
    icon: Settings,
  },
  {
    title: "Granulation",
    description:
      "Advanced hammer mills and shredders create small nuggets, increasing surface area for efficient drying and ensuring uniform technical properties.",
    icon: Factory,
  },
  {
    title: "Controlled Thermal Drying",
    description:
      "Nuggets are dried in modern, temperature-controlled ovens to achieve exact volatile matter standards required by TCVN 3769:2016.",
    icon: Thermometer,
  },
  {
    title: "Quality Control & Certification",
    description:
      "Our on-site laboratory tests every batch for dirt content, ash, nitrogen, volatile matter, Po, and PRI before final certification.",
    icon: Search,
  },
  {
    title: "Baling & Packaging",
    description:
      "Pure rubber is compressed into 33.33kg blocks, vacuum-sealed in polyethylene bags, and palletized according to international shipping standards.",
    icon: Box,
  },
]

export default function FactoryPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-black overflow-hidden">
        <Image
          src="/rubber-manufacturing-factory-machinery.jpg"
          alt="Nam Dat Rubber Processing Factory"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">World-Class Processing</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Combining 8 hectares of modern infrastructure with precision Vietnamese engineering
          </p>
        </div>
      </section>

      {/* Facility Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Dak Nong Facility</h2>
                <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Engineered for Scale and Quality</h3>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established in 2016, our factory in Village 1, Cu Knia Ward, Cu Jut District represents our commitment
                to industrial excellence. Spanning 8 hectares, the facility is strategically located in a rich area of
                natural rubber material to ensure fresh supply and minimal transport degradation.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">15,000t</p>
                  <p className="text-sm font-medium text-muted-foreground">Annual Capacity</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">8 ha</p>
                  <p className="text-sm font-medium text-muted-foreground">Total Facility Area</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">100%</p>
                  <p className="text-sm font-medium text-muted-foreground">Safety Record</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">Modern</p>
                  <p className="text-sm font-medium text-muted-foreground">R&D Laboratory</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/rubber-manufacturing-factory-machinery.jpg"
                alt="Factory Machinery Detail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl font-bold">The Processing Lifecycle</h2>
            <p className="text-lg text-muted-foreground">
              Our methodical approach to rubber processing ensures consistent technical properties across every batch we
              produce.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-8 space-y-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary/40">0{idx + 1}</span>
                      <h4 className="text-xl font-bold">{step.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability & Safety */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-10 bg-primary/5 rounded-3xl space-y-6 border border-primary/10">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-2xl font-bold">Wastewater Treatment</h4>
              <p className="text-muted-foreground leading-relaxed">
                Environmental protection is our top priority. Our facility is equipped with a state-of-the-art
                wastewater treatment system that meets stringent ecological standards, ensuring our operations bring a
                green, clean environment to Dak Nong.
              </p>
            </div>
            <div className="p-10 bg-secondary/5 rounded-3xl space-y-6 border border-secondary/10">
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-secondary" />
              </div>
              <h4 className="text-2xl font-bold">Labor Safety</h4>
              <p className="text-muted-foreground leading-relaxed">
                We operate with a "Safety First" mindset, guaranteeing 100% safe conditions for our employees. Regular
                training, high-quality protective equipment, and automated safety protocols result in a consistent 0%
                accident rate.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
