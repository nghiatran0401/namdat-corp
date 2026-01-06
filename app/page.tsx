import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Globe,
  ShieldCheck,
  Leaf,
  TrendingUp,
  CheckCircle2,
  FlaskConical,
  Microscope,
  Recycle,
  Droplet,
  Mail,
  Phone,
  MapPin,
  Clock,
  Award,
  Factory,
  Zap,
  Users,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export const metadata = {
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
  ],
}

function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden flex items-center bg-black">
      <Image
        src="/industrial-rubber-plantation-aerial-view.jpg"
        alt="Nam Dat Natural Rubber Plantation - Sustainable harvesting in Dak Nong Province"
        fill
        className="object-cover opacity-60 scale-105 animate-in fade-in duration-1000"
        priority
      />
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <Globe className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Certified Exporter to 30+ Countries • TCVN 3769:2016 Compliant
            </span>
          </div>
          <h1 className="text-balance text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Premium Natural Rubber for Global <span className="text-accent italic">Manufacturing</span>
          </h1>
          <p className="max-w-2xl text-lg text-white/80 sm:text-xl leading-relaxed">
            Nam Dat Rubber is Vietnam's leading supplier of high-quality SVR natural rubber. With 10+ years of
            experience, we deliver certified products to manufacturers in 30+ countries worldwide with 15,000 tons
            annual capacity.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button
              size="lg"
              className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 font-bold shadow-lg shadow-primary/20"
              asChild
            >
              <Link href="/products">
                View Product Range <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg bg-white/10 backdrop-blur hover:bg-white/20 border-white/30 text-white font-bold"
              asChild
            >
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  )
}

function ImpactMetrics() {
  const metrics = [
    { label: "Global Markets", value: "30+", icon: Globe },
    { label: "Annual Capacity", value: "15,000t", icon: TrendingUp },
    { label: "Since", value: "2008", icon: Award },
    { label: "Factory Size", value: "8 ha", icon: Factory },
  ]

  return (
    <section className="relative z-20 -mt-16 container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-px overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col items-center justify-center bg-background p-8 text-center transition-colors hover:bg-muted/50"
          >
            <metric.icon className="h-6 w-6 text-primary mb-4" />
            <p className="text-3xl font-bold tracking-tight text-primary md:text-4xl">{metric.value}</p>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground mt-1">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Est. 2008 • Vietnam</h2>
              <h3 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                Vietnam's Leading Natural Rubber Manufacturer
              </h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nam Dat Trading Service Production Company Limited was established in 2011 as a trading leader in
              Vietnam's rubber industry. Recognizing strong domestic and export demand, we built our own manufacturing
              facility in Dak Nong Province to expand capacity and serve global markets with premium quality natural
              rubber.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Located in a region rich with natural rubber resources, we manufacture SVR 3L, SVR 10, SVR 20, CV50, CV60,
              Compound Mixture, and Latex products. Every product meets TCVN 3769:2016 standards and undergoes rigorous
              quality control testing.
            </p>
            <div className="grid sm:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-bold text-xl">Quality Assurance</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every batch undergoes QC testing and inspection per TCVN standards to ensure compliance with
                  international manufacturing requirements.
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <h4 className="font-bold text-xl">Sustainable Practices</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Environmental protection and labor safety are top priorities. We practice responsible harvesting and
                  advanced wastewater treatment.
                </p>
              </div>
            </div>
            <div className="pt-4">
              <Button variant="link" className="px-0 text-primary font-bold text-lg group" asChild>
                <Link href="/about">
                  Learn about our mission & vision{" "}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-3xl -rotate-2"></div>
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/rubber-manufacturing-factory-machinery.jpg"
                alt="Nam Dat Rubber Processing Factory - Modern machinery in Dak Nong"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background border border-border p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-extrabold text-primary">10+</p>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Years in Industry</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Export Quality",
      description: "SVR 3L, SVR 10, SVR 20, CV50, CV60 products meet TCVN 3769:2016 and international standards",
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
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Trusted Partner for Premium Manufacturing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            With 10+ years of experience, we provide international quality natural rubber to global manufacturers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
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
  )
}

function ProductCatalog() {
  const products = [
    {
      id: "svr3l",
      name: "SVR 3L",
      fullName: "Standard Vietnamese Rubber 3L",
      description:
        "Premium bright yellow rubber processed from fresh field latex. Known for high elasticity and purity.",
      applications: ["Precision automotive parts", "High-end footwear", "Medical equipment", "Technical adhesives"],
      specs: {
        dirt: "0.03% Max",
        ash: "0.50% Max",
        nitrogen: "0.60% Max",
        volatile: "0.80% Max",
        po: "35 Min",
        pri: "60 Min",
        color: "6 Max",
      },
    },
    {
      id: "svr10",
      name: "SVR 10",
      fullName: "Standard Vietnamese Rubber 10",
      description:
        "Versatile industrial grade processed from field coagulum. Excellent balance of cost and performance.",
      applications: ["Tire manufacturing", "Conveyor belts", "Inner tubes", "Industrial hoses"],
      specs: {
        dirt: "0.08% Max",
        ash: "0.75% Max",
        nitrogen: "0.60% Max",
        volatile: "0.80% Max",
        po: "30 Min",
        pri: "50 Min",
        color: "N/A",
      },
    },
    {
      id: "svr20",
      name: "SVR 20",
      fullName: "Standard Vietnamese Rubber 20",
      description: "Robust industrial grade for heavy-duty applications requiring high abrasion resistance.",
      applications: ["Heavy truck tires", "Engine mounts", "Anti-vibration pads", "Solid tires"],
      specs: {
        dirt: "0.16% Max",
        ash: "1.00% Max",
        nitrogen: "0.60% Max",
        volatile: "0.80% Max",
        po: "30 Min",
        pri: "40 Min",
        color: "N/A",
      },
    },
    {
      id: "compound",
      name: "Compound",
      fullName: "Compound - Mixture Rubber",
      description: "Engineered mixture for specific industrial high-performance requirements.",
      applications: ["Technical components", "Custom moldings", "Industrial seals"],
      specs: {
        dirt: "0.03% Max",
        ash: "0.50% Max",
        nitrogen: "0.60% Max",
        volatile: "0.80% Max",
        po: "35 Min",
        pri: "60 Min",
        color: "Light",
      },
    },
  ]

  return (
    <section id="products" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Our Product Range</h2>
            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Technical Grade Natural Rubber</h3>
            <p className="text-lg text-muted-foreground">
              We provide standardized natural rubber solutions specifically engineered for global manufacturing chains.
            </p>
          </div>
          <Button variant="outline" className="font-bold border-primary text-primary hover:bg-primary/5 bg-transparent">
            Download Catalog (PDF)
          </Button>
        </div>

        <Tabs defaultValue="svr3l" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 h-auto p-1 bg-background border border-border rounded-xl">
            {products.map((p) => (
              <TabsTrigger
                key={p.id}
                value={p.id}
                className="py-4 text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg transition-all"
              >
                {p.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {products.map((product) => (
            <TabsContent key={product.id} value={product.id} className="animate-in fade-in slide-in-from-bottom-4">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-3xl font-bold tracking-tight">{product.fullName}</h4>
                    <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
                  </div>

                  <div className="space-y-4">
                    <h5 className="font-bold text-sm uppercase tracking-widest text-primary">Key Applications</h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {product.applications.map((app) => (
                        <li key={app} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Button className="w-full sm:w-auto h-12 px-8 font-bold text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                      Request Quote for {product.name}
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <Card className="border-border bg-background shadow-xl rounded-2xl overflow-hidden">
                    <div className="bg-muted px-6 py-4 border-b border-border flex justify-between items-center">
                      <h5 className="font-bold text-sm uppercase tracking-widest">Technical Specifications</h5>
                      <span className="text-xs font-bold text-muted-foreground">Standard: TCVN 3769:2016</span>
                    </div>
                    <CardContent className="p-0">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Parameter</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Unit</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground">Limit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                          {Object.entries(product.specs).map(([key, value]) => (
                            <tr key={key} className="hover:bg-muted/30 transition-colors">
                              <td className="px-6 py-4 font-medium capitalize">
                                {key.replace("po", "Plasticity (Po)")}
                              </td>
                              <td className="px-6 py-4 text-sm text-muted-foreground">
                                {["po", "pri"].includes(key) ? "Index" : "Wt %"}
                              </td>
                              <td className="px-6 py-4 font-bold text-primary">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function FactoryShowcase() {
  const steps = [
    {
      title: "Latex Collection",
      desc: "Fresh latex is sustainably harvested and collected from selected plantations daily.",
      icon: Droplet,
    },
    {
      title: "Quality Testing",
      desc: "Incoming raw materials undergo initial DRC (Dry Rubber Content) testing.",
      icon: Microscope,
    },
    {
      title: "Advanced Processing",
      desc: "Modern machinery performs washing, cleaning, and granulation steps.",
      icon: TrendingUp,
    },
    {
      title: "Drying & Cooling",
      desc: "Controlled thermal processing ensures optimal moisture content for each grade.",
      icon: Recycle,
    },
    {
      title: "Final Lab Certification",
      desc: "Final samples are tested against technical parameters before baling.",
      icon: FlaskConical,
    },
  ]

  return (
    <section id="factory" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary/5 rounded-3xl rotate-2"></div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/rubber-manufacturing-factory-machinery.jpg"
                alt="Nam Dat Rubber Processing Factory"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Operational Excellence</h2>
              <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">World-Class Processing Facilities</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Located in Cu Jut District, Dak Nong Province, our factory operates with an annual capacity of 15,000 tons
              across 8 hectares of modern processing lines.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-muted rounded-full text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 15,000t Annual Capacity
              </div>
              <div className="px-4 py-2 bg-muted rounded-full text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> ISO 9001:2015
              </div>
              <div className="px-4 py-2 bg-muted rounded-full text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Advanced Lab
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h4 className="text-2xl font-bold tracking-tight">Our Processing Lifecycle</h4>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparency in every step ensures the traceability and reliability of our natural rubber products.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 hidden lg:block"></div>

            <div className="grid lg:grid-cols-5 gap-8 relative z-10">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 border-4 border-background">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-bold text-lg leading-tight">{step.title}</h5>
                    <p className="text-sm text-muted-foreground leading-relaxed px-4">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Contact Us</h2>
              <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Global Partner Network</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Connect with our sales team for international shipping inquiries, bulk orders, or technical
                specifications. We typically respond within 12-24 business hours.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Main Headquarters</h4>
                  <p className="text-sm text-muted-foreground">
                    1/27 Huynh Lan Khanh, Ward 2, Tan Binh District, HCM City
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Email Inquiry</h4>
                  <p className="text-sm text-muted-foreground">contact@namdatrubber.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Phone Support</h4>
                  <p className="text-sm text-muted-foreground">+84 28 8889 9979</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Business Hours</h4>
                  <p className="text-sm text-muted-foreground">Mon - Fri: 8:00 AM - 5:00 PM (GMT+7)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-border bg-background shadow-2xl rounded-3xl overflow-hidden">
              <div className="bg-primary px-8 py-10 text-white">
                <h4 className="text-2xl font-bold">Request a Custom Quote</h4>
                <p className="text-white/80 mt-2">Fill out the form below for volume-based pricing and availability.</p>
              </div>
              <CardContent className="p-8 lg:p-10">
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        Full Name
                      </label>
                      <Input placeholder="John Doe" className="h-12 border-border/60 bg-muted/20 focus:bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="john@company.com"
                        className="h-12 border-border/60 bg-muted/20 focus:bg-background"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        Company Name
                      </label>
                      <Input
                        placeholder="Industrial Tech Ltd"
                        className="h-12 border-border/60 bg-muted/20 focus:bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        Product Grade
                      </label>
                      <Select>
                        <SelectTrigger className="h-12 border-border/60 bg-muted/20 focus:bg-background">
                          <SelectValue placeholder="Select Grade" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="svr3l">SVR 3L</SelectItem>
                          <SelectItem value="svr10">SVR 10</SelectItem>
                          <SelectItem value="svr20">SVR 20</SelectItem>
                          <SelectItem value="compound">Compound</SelectItem>
                          <SelectItem value="mixed">Multiple Grades</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Monthly Volume (Tons)
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g. 50"
                      className="h-12 border-border/60 bg-muted/20 focus:bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Additional Requirements
                    </label>
                    <Textarea
                      placeholder="Specify packaging needs, shipping destination, or technical queries..."
                      className="min-h-[120px] border-border/60 bg-muted/20 focus:bg-background resize-none"
                    />
                  </div>

                  <Button className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                    Submit Quote Request
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

function CoreValuesSection() {
  return (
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
  )
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Impact Numbers */}
        <ImpactMetrics />

        {/* Core Values Section */}
        <CoreValuesSection />

        {/* Core Values */}
        <AboutSection />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Factory Showcase */}
        <FactoryShowcase />

        {/* Featured Products */}
        <ProductCatalog />

        {/* Contact & Quote System */}
        <ContactSection />
      </main>

      {/* Footer */}
    </div>
  )
}
