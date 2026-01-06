import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, MapPin, Mail, Building2, Factory, Award, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - Nam Đạt Rubber | Leading Natural Rubber Manufacturer",
  description: "Established in 2011, Nam Đạt is a leading natural rubber manufacturer in Vietnam with 15,000 tons annual capacity. Learn about our mission, vision, and core values.",
  keywords: [
    "Nam Đạt Rubber",
    "rubber manufacturer Vietnam",
    "natural rubber company",
    "rubber factory",
    "Vietnam rubber industry",
    "sustainable rubber",
  ],
  openGraph: {
    title: "About Nam Đạt Rubber - Leading Natural Rubber Manufacturer",
    description: "Established in 2011, Nam Đạt is a leading natural rubber manufacturer in Vietnam with 15,000 tons annual capacity.",
    type: "website",
    url: "/about",
  },
  alternates: {
    canonical: "/about",
    languages: {
      "en-US": "/about",
      "vi-VN": "/vi/about",
    },
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance uppercase">About Nam Đạt</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Leading the natural rubber industry with sustainability and excellence since 2011
          </p>
        </div>
      </section>

      <section className="py-20 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Introduction</h2>
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">NAM DAT TRADING SERVICE PRODUCTION COMPANY LIMITED</strong> is the
              leading company in natural rubber manufacturing.
            </p>
            <p className="leading-relaxed">
              Our company was established in 2011, one of the trading leaders in Vietnam rubber industry. Having
              realized the increasing demand of domestic and export markets, we built up our own factory, located in
              Dak Nong Province. Our aim is to produce natural rubber for expanding our capacity in order to meet the
              greater inquiries.
            </p>
            <p className="leading-relaxed font-medium text-foreground">
              We are always committed to implementing Nam Dat Company's cultural standards based on 4 core values:
              Integrity, Quality, Safety and Environment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Head Office</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Year of Establishment:</dt>
                    <dd className="text-muted-foreground">2011</dd>
                  </div>
                  <div className="pt-4 border-t">
                    <dt className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Address:
                    </dt>
                    <dd className="text-muted-foreground">1/27 Huynh Lan Khanh, Ward 2, Tan Binh District, Ho Chi Minh City</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Phone:</dt>
                    <dd className="text-muted-foreground">(+84) 28 8889 9979</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email:
                    </dt>
                    <dd className="text-muted-foreground">info@namdatrubber.com</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/30 bg-primary/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Factory className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Our Factory</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Location:</dt>
                    <dd className="text-muted-foreground">
                      Village 1, Cu Knia Ward, Cu Jut District, Dak Nong Province, Vietnam
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Total Area:</dt>
                    <dd className="text-muted-foreground">8 hectares</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Total Capacity:</dt>
                    <dd className="text-muted-foreground font-bold text-primary text-base">15,000 tons/year</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 border-b">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Vision & Mission</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Mission</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our mission is to create products with the highest sustainability and commercial value, bringing
                  sustainable value to all partners.
                </p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="#">
                    <Download className="h-4 w-4 mr-2" />
                    Download Company Profile
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Vision</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To become one of the leading natural rubber material suppliers in the Asian region and in the world.
                </p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="#">
                    <Download className="h-4 w-4 mr-2" />
                    Download Product Catalog
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
