import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, User, MessageSquare, Building2, Factory, Globe } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - Nam Đạt Rubber | Global Sales & Inquiries",
  description:
    "Connect with Nam Đạt Rubber's sales team. Headquarters in Ho Chi Minh City and Factory in Dak Nong. Request quotes for SVR 3L, 10, 20 and specialty rubber.",
  keywords: [
    "contact Nam Đạt Rubber",
    "rubber supplier contact",
    "rubber quote",
    "Vietnam rubber exporter",
    "rubber sales",
  ],
  openGraph: {
    title: "Contact Nam Đạt Rubber - Global Sales & Inquiries",
    description:
      "Get in touch with our sales team. Request quotes for natural rubber products. Headquarters in Ho Chi Minh City.",
    type: "website",
    url: "/contact",
  },
  alternates: {
    canonical: "/contact",
    languages: {
      "en-US": "/contact",
      "vi-VN": "/vi/contact",
    },
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our global sales team is ready to assist with your technical inquiries and volume orders.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Send a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and one of our experts will get back to you within 24 business hours.
                </p>
              </div>

              <Card className="border-2">
                <CardContent className="p-8">
                  <form className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input id="first-name" placeholder="Enter your first name" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input id="last-name" placeholder="Enter your last name" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="email@company.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Inquiry Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quote">Request a Quote</SelectItem>
                          <SelectItem value="technical">Technical Specification</SelectItem>
                          <SelectItem value="shipping">Shipping & Logistics</SelectItem>
                          <SelectItem value="partnership">Global Partnership</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px]" required />
                    </div>
                    <Button size="lg" className="w-full font-bold">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Address & Contact</h2>
                <p className="text-muted-foreground">Reach us via our office or factory locations.</p>
              </div>

              <div className="space-y-6">
                {/* Office Info */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg">Commercial Office</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          1/27 Huynh Lan Khanh, Ward 2, Tan Binh District, Ho Chi Minh City, Vietnam
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">(+84) 28 8889 9979</p>
                      </div>
                      <div className="flex gap-3">
                        <User className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Contact Person: <span className="font-semibold text-foreground">Ms. Jenny Phuong</span>
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">info@namdatrubber.com</p>
                      </div>
                      <div className="flex gap-3 pt-2">
                        <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">H/P: +84 369 601 816</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Factory Info */}
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Factory className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-bold text-lg">Dak Nong Factory</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Village 1, Cu Knia Ward, Cu Jut District, Dak Nong Province, Vietnam
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <User className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Area: <span className="font-semibold text-foreground">8 hectares</span>
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Phone className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">sale@namdatrubber.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Map Placeholder */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="text-3xl font-bold">Global Presence</h2>
          <div className="relative aspect-[21/9] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden bg-primary/10 flex items-center justify-center">
            <Globe className="h-32 w-32 text-primary/20 animate-pulse" />
            <p className="absolute text-primary/60 font-bold text-xl">Exporting to 30+ Countries Worldwide</p>
          </div>
        </div>
      </section>
    </main>
  )
}
