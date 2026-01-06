import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Briefcase, DollarSign, Clock, ArrowRight, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Recruitment - Nam Đạt Rubber | Join Our Team",
  description:
    "Join Nam Đạt Rubber team. We are hiring talented professionals for various positions. Competitive salary and benefits.",
  keywords: [
    "rubber industry jobs",
    "Vietnam rubber jobs",
    "rubber manufacturing careers",
    "rubber company jobs",
    "industrial jobs Vietnam",
  ],
  openGraph: {
    title: "Recruitment - Join Nam Đạt Rubber Team",
    description:
      "We are hiring talented professionals for various positions in rubber manufacturing and export. Competitive salary and benefits.",
    type: "website",
    url: "/recruitment",
  },
  alternates: {
    canonical: "/recruitment",
    languages: {
      "en-US": "/recruitment",
      "vi-VN": "/vi/recruitment",
    },
  },
}

const jobListings = [
  {
    id: "sales-executive",
    title: "Sales Executive - Natural Rubber Products",
    category: "Sales & Marketing",
    location: "Ho Chi Minh City",
    salary: "Competitive + Bonus",
    type: "Full-time",
    posted: "2024-01-15",
    description:
      "We are seeking an experienced Sales Executive to manage client relationships and drive sales growth for our natural rubber products in both domestic and international markets.",
    requirements: [
      "3+ years of sales experience in rubber or chemical industry",
      "Strong English communication skills (both written and verbal)",
      "Experience with export-import procedures",
      "Ability to build and maintain long-term client relationships",
      "Valid driving license",
    ],
    benefits: ["Health insurance", "Annual bonus", "Professional development", "Flexible working hours"],
  },
  {
    id: "production-manager",
    title: "Production Manager",
    category: "Operations",
    location: "Dak Nong Factory",
    salary: "15-20 million VND/month",
    type: "Full-time",
    posted: "2024-01-10",
    description:
      "Oversee daily production operations, ensure quality standards compliance, and manage production team efficiency at our modern manufacturing facility.",
    requirements: [
      "5+ years of production management experience",
      "Knowledge of rubber manufacturing processes",
      "Strong team leadership abilities",
      "TCVN 3769:2016 standard compliance experience",
      "Bachelor's degree in Engineering or related field",
    ],
    benefits: ["Competitive salary", "Performance bonus", "Housing support", "Health insurance"],
  },
  {
    id: "quality-control",
    title: "Quality Control Specialist",
    category: "Quality Assurance",
    location: "Dak Nong Factory",
    salary: "10-15 million VND/month",
    type: "Full-time",
    posted: "2024-01-05",
    description:
      "Monitor product quality throughout production, perform testing, and maintain records ensuring all products meet TCVN 3769:2016 and international standards.",
    requirements: [
      "2+ years in quality control or laboratory testing",
      "Familiarity with rubber testing methods",
      "Attention to detail and analytical skills",
      "Ability to use quality control equipment",
      "High school diploma or above",
    ],
    benefits: ["Health insurance", "Meal allowance", "Professional training", "Overtime pay"],
  },
  {
    id: "export-specialist",
    title: "Export Specialist",
    category: "Logistics & Export",
    location: "Ho Chi Minh City",
    salary: "12-18 million VND/month",
    type: "Full-time",
    posted: "2024-01-01",
    description:
      "Handle export documentation, coordinate logistics, and ensure smooth delivery of rubber products to our 30+ international clients worldwide.",
    requirements: [
      "3+ years of export/import experience",
      "Expert in HS codes and export regulations",
      "Strong organizational and communication skills",
      "Experience with shipping software and systems",
      "English proficiency required",
    ],
    benefits: ["Competitive package", "Bonus structure", "Career advancement", "International exposure"],
  },
  {
    id: "warehouse-supervisor",
    title: "Warehouse Supervisor",
    category: "Logistics",
    location: "Dak Nong Factory",
    salary: "9-13 million VND/month",
    type: "Full-time",
    posted: "2023-12-28",
    description:
      "Manage warehouse operations, inventory control, and ensure efficient storage and distribution of finished rubber products.",
    requirements: [
      "3+ years of warehouse management experience",
      "Strong inventory management skills",
      "Leadership and team coordination abilities",
      "Knowledge of warehouse safety protocols",
      "Physical capability for occasional field work",
    ],
    benefits: ["Health insurance", "Meal allowance", "Shift bonuses", "Safety equipment"],
  },
  {
    id: "internship-chemical-eng",
    title: "Chemical Engineering Internship",
    category: "Research & Development",
    location: "Dak Nong Factory",
    salary: "4-6 million VND/month",
    type: "Internship (6-12 months)",
    posted: "2023-12-20",
    description:
      "Join our R&D team and gain practical experience in rubber formulation, product development, and process optimization at our state-of-the-art facility.",
    requirements: [
      "Currently enrolled or recent graduate in Chemical Engineering or related field",
      "Strong academic performance",
      "Eagerness to learn and hands-on mentality",
      "Basic English proficiency",
      "Available for 6-12 month internship",
    ],
    benefits: ["Internship allowance", "On-the-job training", "Mentorship program", "Potential full-time offer"],
  },
]

export default function RecruitmentPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Join Nam Đạt Rubber</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Build a career with Vietnam's leading natural rubber manufacturer
          </p>
        </div>
      </section>

      {/* About Careers Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Work With Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Career Growth</h3>
                <p className="text-muted-foreground text-sm">
                  Opportunities for professional development and advancement in a growing company
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Competitive Salary</h3>
                <p className="text-muted-foreground text-sm">
                  Attractive compensation packages with performance bonuses and benefits
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Great Team Culture</h3>
                <p className="text-muted-foreground text-sm">
                  Work in a supportive environment with experienced professionals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore available positions and find your next career opportunity at Nam Đạt Rubber
            </p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {jobListings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                          {job.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">{job.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Posted: {new Date(job.posted).toLocaleDateString()}
                    </span>
                    <Button className="gap-2" asChild>
                      <Link href={`/recruitment/${job.id}`}>
                        View Details <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don't See Your Position?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Send us your CV and let us know about your interest. We are always looking for talented individuals.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="mailto:hr@namdatrubber.com">Send Your CV</a>
          </Button>
        </div>
      </section>
    </main>
  )
}
