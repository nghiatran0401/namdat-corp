import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldCheck, Factory, Leaf, Users, Award, Zap, TrendingUp, Globe, ArrowRight } from "lucide-react"

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer & Exporter | TCVN Standard",
  description:
    "Leading Vietnamese natural rubber manufacturer exporting to 30+ countries. SVR 3L, SVR 10, SVR 20, CV50, CV60 & Compound. ISO 9001 certified. 15,000 tons annual capacity.",
  keywords: [
    "natural rubber",
    "SVR 3L",
    "SVR 10",
    "SVR 20",
    "CV50",
    "CV60",
    "rubber manufacturer",
    "Vietnam",
    "rubber export",
    "TCVN 3769:2016",
    "rubber supplier",
    "industrial rubber",
  ],
  openGraph: {
    title: "Nam Đạt Rubber - Premium Natural Rubber Manufacturer & Exporter",
    description:
      "Leading Vietnamese natural rubber manufacturer exporting to 30+ countries. TCVN 3769:2016 certified. 15,000 tons annual capacity.",
    type: "website",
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
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "vi-VN": "/vi",
    },
  },
}

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] sm:min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
        <Image
          src="/industrial-rubber-plantation-aerial-view.jpg"
          alt="Nam Dat Natural Rubber Plantation - Sustainable harvesting in Dak Nong Province"
          fill
          className="object-cover opacity-50 scale-105 animate-in fade-in duration-1000"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background"></div>

        <div className="container relative z-10 px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 sm:px-4 backdrop-blur-md mb-6 sm:mb-8">
            <Globe className="h-3 w-3 sm:h-4 sm:w-4 text-accent shrink-0" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/90 leading-tight">
              <span className="hidden sm:inline">Exporting to 30+ Countries • </span>TCVN 3769:2016 Compliant
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 tracking-tight text-white text-balance leading-[1.1]">
            Premium Natural Rubber <br />
            <span className="text-accent italic font-light">For Global Manufacturing</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/85 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-light px-4">
            Nam Dat Rubber is Vietnam's leading manufacturer of natural rubber with advanced technology, committed to a
            sustainable future and international quality. 15,000 tons annual capacity, serving 30+ countries worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-xl h-12 sm:h-14 w-full sm:w-auto"
              asChild
            >
              <Link href="/products" className="flex items-center justify-center gap-2">
                Explore Products <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white font-bold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg h-12 sm:h-14 w-full sm:w-auto"
              asChild
            >
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="relative z-20 -mt-12 sm:-mt-16 container mx-auto px-4 sm:px-6 mb-16 sm:mb-20 md:mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 rounded-xl sm:rounded-2xl border border-border/50 bg-background shadow-xl sm:shadow-2xl overflow-hidden">
          {[
            { value: "10+", label: "Years Experience", icon: Award },
            { value: "15,000", label: "Tons/Year Capacity", icon: TrendingUp },
            { value: "30+", label: "Export Countries", icon: Globe },
            { value: "8 ha", label: "Factory Area", icon: Factory },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8 text-center border-r border-border/30 last:border-r-0 hover:bg-muted/40 transition-all"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary mb-2 sm:mb-3" />
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-muted-foreground leading-tight px-1">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-background">
        <div className="container px-4 sm:px-6 mx-auto max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3 sm:mb-4">Why Choose Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance leading-tight">
              Trusted Partner for Premium Manufacturing
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              With 10+ years of experience, we provide international quality natural rubber to global manufacturers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Award,
                title: "Export Quality",
                description:
                  "SVR 3L, SVR 10, SVR 20, CV50, CV60 products meet TCVN 3769:2016 and international standards",
              },
              {
                icon: Factory,
                title: "Modern Technology",
                description:
                  "8-hectare factory equipped with advanced machinery, optimized production processes and high-tech wastewater treatment",
              },
              {
                icon: ShieldCheck,
                title: "Strict Quality Control",
                description: "Every batch undergoes rigorous QC inspection and testing according to international standards",
              },
              {
                icon: Zap,
                title: "Continuous R&D Investment",
                description:
                  "Commitment to technological advancement to develop premium products like medical-grade latex and specialty blends",
              },
              {
                icon: Users,
                title: "Professional Team",
                description: "Staff with 10+ years of rubber industry experience, available 24/7 customer support",
              },
              {
                icon: Leaf,
                title: "Sustainable Growth",
                description: "Committed to environmental protection, community development and eco-standard production practices",
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card
                  key={i}
                  className="border-border/50 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all"
                >
                  <CardContent className="pt-8">
                    <div className="mb-4 p-3 rounded-lg bg-primary/5 w-fit">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground/80">Our Core Values</p>
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">4 Pillars of Nam Đạt Growth</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Integrity", desc: "Commitment to clients and partners is our top priority" },
              { title: "Quality", desc: "Every product reflects our dedication and professionalism" },
              { title: "Safety", desc: "Health of our employees and users is our highest responsibility" },
              { title: "Environment", desc: "Green manufacturing and ecosystem protection are paramount" },
            ].map((value, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary-foreground/10 font-bold text-2xl">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Our Products</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">International Standard Natural Rubber</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12 leading-relaxed">
            From SVR 3L to CV 60, we provide a complete range of rubber products suitable for all manufacturing
            requirements of customers worldwide.
          </p>
          <Button size="lg" className="font-bold text-lg px-10 py-6 shadow-lg shadow-primary/20" asChild>
            <Link href="/products" className="flex items-center gap-2">
              View All Products <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Factory Showcase */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Modern Factory</h2>
            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Advanced Production Facility</h3>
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
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nam Dat Factory was built in 2016, located in Village 1, Cu Knia Ward, Cu Jut District, Dak Nong
                Province. With a scale of 8 hectares and a capacity of 15,000 tons/year, we are fully equipped with
                modern technology to meet international standards.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">Processing Lines: SVR 3L, SVR 10, CV50/60, Compound, Latex</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">High-tech wastewater treatment system</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">International standard testing laboratory</span>
                </div>
              </div>

              <Button asChild className="w-full sm:w-auto shadow-lg shadow-primary/20">
                <Link href="/factory">Learn More About Our Factory</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Rubber Consultation?</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
            Contact Nam Dat's expert team today. We are ready to help you find the best rubber solution for your
            manufacturing needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="font-bold text-lg px-10 py-6 shadow-lg shadow-primary/20" asChild>
              <Link href="/contact">Contact Us Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="font-bold text-lg px-10 py-6 bg-transparent" asChild>
              <Link href="tel:+842888899979">Call: +84 28 8889 9979</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
