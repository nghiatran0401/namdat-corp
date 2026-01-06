import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, MapPin, Mail, Building2, Factory, Award, Shield, Leaf, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - Nam Đạt Rubber | Leading Natural Rubber Manufacturer",
  description: "Established in 2011, Nam Đạt is a leading natural rubber manufacturer in Vietnam with 15,000 tons annual capacity. Learn about our mission, vision, and core values.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
            About Nam Đạt
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Leading the natural rubber industry with sustainability and excellence since 2011
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">About Us</h2>
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">NAM DAT TRADING SERVICE PRODUCTION COMPANY LIMITED</strong> is the leading company in natural rubber manufacturing.
            </p>
            <p className="leading-relaxed">
              Our company was established in 2011, one of the trading leaders in Vietnam rubber industry. Having realized the increasing demand of domestic and export markets, we built up our own factory, located in Dak Nong Province. Our aim is to produce natural rubber for expanding our capacity in order to meet the greater inquiries in domestics and export.
            </p>
            <p className="leading-relaxed">
              Our products are committed to sustainability and high quality. We develop our products to achieve high standard commercial rate and qualify Vietnam Standard in rubber industry.
            </p>
            <p className="leading-relaxed">
              Located in a rich area of natural rubber material, we are proud of manufacturing our products with the highest quality such as natural rubber SVR 3L, SVR 10, SVR CV50, CV60, Compound Mixture and Latex.
            </p>
            <p className="leading-relaxed">
              In our factory, environmental protection and labor safety are put on the top priority.
            </p>
            <p className="leading-relaxed font-medium text-foreground">
              We are dedicated to brand name of Nam Dat Company based on 4 core values: Prestige, Quality, Safety and Environment.
            </p>
          </div>
        </div>
      </section>

      {/* Head Office & Factory */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Head Office */}
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Our Head Office</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Year of Establishment:</dt>
                    <dd className="text-muted-foreground">2011</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Location:</dt>
                    <dd className="text-muted-foreground">Ho Chi Minh City</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Capacity in Trading:</dt>
                    <dd className="text-muted-foreground">10,000 tons/year</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Scopes of Business:</dt>
                    <dd className="text-muted-foreground">Rubber Trading</dd>
                  </div>
                  <div className="pt-4 border-t">
                    <dt className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Address:
                    </dt>
                    <dd className="text-muted-foreground">14/38 Dao Duy Anh, Ward 9, Phu Nhuan District, Ho Chi Minh City</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Tel:</dt>
                    <dd className="text-muted-foreground">(+84) 28 38440799</dd>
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

            {/* Factory */}
            <Card className="border-2 border-primary/30 bg-primary/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Factory className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Our Factory</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Year of Establishment:</dt>
                    <dd className="text-muted-foreground">2016</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Location:</dt>
                    <dd className="text-muted-foreground">Village 1, Cu Knia Ward, Cu Jut District, Dak Nong Province, Vietnam</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Total Area:</dt>
                    <dd className="text-muted-foreground">8 hectares</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Scopes of Business:</dt>
                    <dd className="text-muted-foreground">Rubber Manufacturer</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Processing Lines:</dt>
                    <dd className="text-muted-foreground">SVR 3L, SVR 10, CV50/60, Compound mixture, Latex</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Total Capacity:</dt>
                    <dd className="text-muted-foreground font-bold text-primary text-base">15,000 tons/year</dd>
                  </div>
                  <div className="pt-4 border-t">
                    <dt className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email:
                    </dt>
                    <dd className="text-muted-foreground">sale@namdatrubber.com</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="max-w-4xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-lg">
              We supply global manufactures and trading companies with a high quality sourcing such as SVR 3L, SVR 10, SVR 20, CV60, CV50 and Compound mixture, Latex from our reliable and fair trade factory.
            </p>
            <ul className="space-y-4 pl-6">
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Our factory is equipped with modern machinery, manufacturing process and wastewater treatment technology.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Our products passed QC and Test results based on TCVN.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Our methodical and non-stop investment in R&D always help us produce high quality such as products from Latex, medical gloves...</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Company team with experience over than 10 years in rubber industry.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span className="font-semibold text-foreground">OEM & ODM capabilities</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                </div>
                <ul className="space-y-4 text-muted-foreground leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Trust, prestige and quality are the core values of our business.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Creating sustainable values for all partners in domestic and international markets.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Customer's enquiry and satisfaction are our top priorities.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Our mission is to create our products with the highest sustainability and commerce.</span>
                  </li>
                </ul>
                <Button variant="outline" className="mt-6 w-full" asChild>
                  <a href="/downloads/mission-brochure.pdf" download>
                    <Download className="h-4 w-4 mr-2" />
                    Download Brochure
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                </div>
                <ul className="space-y-4 text-muted-foreground leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>To become one of the leading natural rubber material supplier in Asian region and in the world.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>To ensure the sustainability of becoming the first choice of the consumer with our product and service quality.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>Aiming at the goal of making the company become a diversified manufacturing company for rubber products and developing our brand name in the world.</span>
                  </li>
                </ul>
                <Button variant="outline" className="mt-6 w-full" asChild>
                  <a href="/downloads/company-profile.pdf" download>
                    <Download className="h-4 w-4 mr-2" />
                    Download Company Profile
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Our Core Values</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            We are dedicated to Nam Dat Company's cultural standards based on 4 core values
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Prestige */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Prestige</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Commitment to respect ethical standards, keep trust to build trust in relationships, maintain reputation in dealing with customers and partners on the basis of harmonizing the interests of the parties involved.
                </p>
              </CardContent>
            </Card>

            {/* Quality */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Quality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "Quality makes the brand", therefore, the products of Nam Dat Company undergo rigorous selection and quality control processes throughout raw materials.
                </p>
              </CardContent>
            </Card>

            {/* Safety */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Safety</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "Safety first", We guarantee 100% safety conditions for our employees also, 0% accidence in purchasing and manufacturing process.
                </p>
              </CardContent>
            </Card>

            {/* Environment */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Environment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We focus on "environmental protection" as the top priority during product's entire life cycle. Our criteria is to bring the green, clean environment for nature and community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join our growing list of satisfied clients worldwide
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="/contact">Get in Touch</a>
          </Button>
        </div>
      </section>
    </main>
  )
}
