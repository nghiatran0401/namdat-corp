import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Natural Rubber Products - SVR 3L, SVR 10, SVR 20, CV | Nam Đạt Rubber",
  description:
    "High-quality technical grade natural rubber products including SVR 3L, SVR 10, SVR 20, CV 50/60, and compound mixtures. Manufactured in Vietnam to TCVN 3769:2016 standards.",
  keywords: [
    "natural rubber products",
    "SVR 3L",
    "SVR 10",
    "SVR 20",
    "CV50",
    "CV60",
    "compound rubber",
    "rubber blocks",
    "TCVN 3769:2016",
    "rubber catalog",
  ],
  openGraph: {
    title: "Natural Rubber Products Catalog - Nam Đạt Rubber",
    description:
      "Browse our complete range of natural rubber products. SVR 3L, SVR 10, SVR 20, CV50, CV60, and Compound mixtures. TCVN 3769:2016 certified.",
    type: "website",
    url: "/products",
  },
  alternates: {
    canonical: "/products",
    languages: {
      "en-US": "/products",
      "vi-VN": "/vi/products",
    },
  },
}

const products = [
  {
    id: "svr-3l",
    name: "Natural Rubber SVR 3L",
    shortName: "SVR 3L",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    description: "Premium bright yellow rubber processed from fresh field latex. Known for high elasticity and purity.",
    features: ["Light color", "High level of purity", "High elasticity and elongation", "Good aging resistance"],
    category: "Premium Grade",
  },
  {
    id: "svr-10",
    name: "Natural Rubber SVR 10",
    shortName: "SVR 10",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    description: "Versatile industrial grade processed from field coagulum. Excellent balance of cost and performance.",
    features: ["Light color", "High level of purity", "High elasticity and elongation", "Good aging resistance"],
    category: "Industrial Grade",
  },
  {
    id: "svr-20",
    name: "Natural Rubber SVR 20",
    shortName: "SVR 20",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    description: "Robust industrial grade for heavy-duty applications requiring high abrasion resistance.",
    features: ["Light color", "High level of purity", "High elasticity and elongation", "Good aging resistance"],
    category: "Industrial Grade",
  },
  {
    id: "svr-cv-50",
    name: "Natural Rubber SVR CV 50",
    shortName: "CV 50",
    image: "/constant-viscosity-natural-rubber-cv-50-blocks.jpg",
    description: "Constant viscosity rubber with stable viscosity properties for specialized applications.",
    features: ["Stable viscosity", "High flexibility", "Good adhesion", "Excellent processing properties"],
    category: "Specialty Grade",
  },
  {
    id: "svr-cv-60",
    name: "Natural Rubber SVR CV 60",
    shortName: "CV 60",
    image: "/constant-viscosity-natural-rubber-cv-60-manufactur.jpg",
    description: "Premium constant viscosity grade for applications requiring precise viscosity control.",
    features: ["Stable viscosity", "High flexibility", "Good adhesion", "Excellent processing properties"],
    category: "Specialty Grade",
  },
  {
    id: "compound-mixture",
    name: "Compound - Mixture Rubber",
    shortName: "Compound",
    image: "/compound-mixture-rubber-custom-blend-industrial.jpg",
    description: "Engineered mixture of natural and synthetic rubber for specific industrial requirements.",
    features: ["Custom formulations", "Optimized properties", "Cost-effective", "Consistent quality"],
    category: "Custom Grade",
  },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Our Product Range</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Technical grade natural rubber manufactured to TCVN 3769:2016 standards for global industrial applications
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {products.map((product, index) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="block"
              >
                <Card className="group overflow-hidden hover:shadow-xl transition-all border-2 hover:border-primary/50 cursor-pointer h-full">
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      quality={85}
                      priority={index < 3}
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {product.category}
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                      <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                    </div>
                    <ul className="space-y-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-4 group/btn pointer-events-none">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Need Technical Specifications?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Download our comprehensive product catalog or contact our technical team for detailed specifications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Download Catalog (PDF)
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
              asChild
            >
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
