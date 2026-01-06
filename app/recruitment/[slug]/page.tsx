import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, MapPin, Clock, DollarSign } from "lucide-react"

const jobListings = {
  "sales-executive": {
    title: "Sales Executive - Natural Rubber Products",
    location: "Ho Chi Minh City",
    salary: "Competitive + Bonus",
    type: "Full-time",
    posted: "2024-01-15",
    description:
      "We are seeking an experienced Sales Executive to manage client relationships and drive sales growth for our natural rubber products in both domestic and international markets.",
    fullDescription: `As a Sales Executive at Nam Đạt Rubber, you will be responsible for:
- Developing and maintaining relationships with key clients
- Identifying new business opportunities in domestic and export markets
- Managing sales pipelines and meeting monthly/quarterly targets
- Presenting product solutions to prospective clients
- Collaborating with production and logistics teams
- Attending industry conferences and trade shows`,
    requirements: [
      "3+ years of sales experience in rubber or chemical industry",
      "Strong English communication skills (both written and verbal)",
      "Experience with export-import procedures",
      "Ability to build and maintain long-term client relationships",
      "Valid driving license",
      "Proven track record of meeting sales targets",
    ],
    benefits: [
      "Competitive salary package",
      "Annual performance bonus",
      "Health insurance and dental coverage",
      "Professional development opportunities",
      "Flexible working hours",
      "Travel allowance",
    ],
  },
  "production-manager": {
    title: "Production Manager",
    location: "Dak Nong Factory",
    salary: "15-20 million VND/month",
    type: "Full-time",
    posted: "2024-01-10",
    description:
      "Oversee daily production operations, ensure quality standards compliance, and manage production team efficiency at our modern manufacturing facility.",
    fullDescription: `Lead our production operations at our state-of-the-art Dak Nong facility. Responsibilities include:
- Planning and scheduling daily production runs
- Monitoring quality metrics and TCVN compliance
- Managing and developing production team members
- Troubleshooting production issues and implementing solutions
- Optimizing production efficiency and reducing waste
- Coordinating with quality and logistics departments`,
    requirements: [
      "5+ years of production management experience",
      "Knowledge of rubber manufacturing processes",
      "Strong team leadership abilities",
      "TCVN 3769:2016 standard compliance experience",
      "Bachelor's degree in Engineering or related field",
      "Experience with production planning software",
    ],
    benefits: [
      "Competitive salary 15-20M VND/month",
      "Performance bonus (up to 3 months)",
      "Housing support or allowance",
      "Health insurance",
      "Professional development",
      "Equipment support",
    ],
  },
  "quality-control": {
    title: "Quality Control Specialist",
    location: "Dak Nong Factory",
    salary: "10-15 million VND/month",
    type: "Full-time",
    posted: "2024-01-05",
    description:
      "Monitor product quality throughout production, perform testing, and maintain records ensuring all products meet TCVN 3769:2016 and international standards.",
    fullDescription: `Ensure Nam Đạt's commitment to quality excellence. Your role will involve:
- Conducting in-process and final product quality inspections
- Performing physical and chemical testing on rubber samples
- Maintaining detailed quality control records and documentation
- Identifying quality issues and coordinating corrective actions
- Training production staff on quality procedures
- Supporting ISO and TCVN standard compliance`,
    requirements: [
      "2+ years in quality control or laboratory testing",
      "Familiarity with rubber testing methods and equipment",
      "Attention to detail and analytical skills",
      "Ability to use quality control and testing equipment",
      "High school diploma or above",
      "Knowledge of TCVN standards preferred",
    ],
    benefits: [
      "Health insurance",
      "Meal allowance",
      "Professional training in quality standards",
      "Overtime compensation",
      "Safety equipment provided",
    ],
  },
  "export-specialist": {
    title: "Export Specialist",
    location: "Ho Chi Minh City",
    salary: "12-18 million VND/month",
    type: "Full-time",
    posted: "2024-01-01",
    description:
      "Handle export documentation, coordinate logistics, and ensure smooth delivery of rubber products to our 30+ international clients worldwide.",
    fullDescription: `Facilitate Nam Đạt's global operations as our Export Specialist:
- Preparing and verifying export documentation and customs forms
- Coordinating with shipping lines and logistics providers
- Tracking shipments and ensuring on-time delivery
- Managing HS codes and export compliance regulations
- Communicating with international clients regarding shipments
- Maintaining export records and resolving shipping issues`,
    requirements: [
      "3+ years of export/import experience",
      "Expert knowledge in HS codes and export regulations",
      "Strong organizational and communication skills",
      "Experience with shipping software and ERP systems",
      "English proficiency (intermediate or higher)",
      "Familiarity with Vietnamese customs procedures",
    ],
    benefits: [
      "Competitive salary package 12-18M VND/month",
      "Performance-based bonus structure",
      "Career advancement opportunities",
      "International exposure and training",
      "Health insurance",
    ],
  },
  "warehouse-supervisor": {
    title: "Warehouse Supervisor",
    location: "Dak Nong Factory",
    salary: "9-13 million VND/month",
    type: "Full-time",
    posted: "2023-12-28",
    description:
      "Manage warehouse operations, inventory control, and ensure efficient storage and distribution of finished rubber products.",
    fullDescription: `Lead our warehouse operations at the Dak Nong facility:
- Managing daily warehouse operations and team supervision
- Maintaining accurate inventory records and control
- Coordinating product receiving, storage, and shipment
- Implementing warehouse safety protocols
- Optimizing storage efficiency and product rotation
- Reporting inventory metrics and addressing discrepancies`,
    requirements: [
      "3+ years of warehouse management experience",
      "Strong inventory management and organizational skills",
      "Leadership and team coordination abilities",
      "Knowledge of warehouse safety and protocols",
      "Physical capability for occasional field work",
      "Basic computer skills for inventory systems",
    ],
    benefits: ["Health insurance", "Meal allowance", "Shift bonuses", "Safety equipment provided", "Team incentives"],
  },
  "internship-chemical-eng": {
    title: "Chemical Engineering Internship",
    location: "Dak Nong Factory",
    salary: "4-6 million VND/month",
    type: "Internship (6-12 months)",
    posted: "2023-12-20",
    description:
      "Join our R&D team and gain practical experience in rubber formulation, product development, and process optimization at our state-of-the-art facility.",
    fullDescription: `Gain hands-on experience in rubber manufacturing and research:
- Assisting with rubber formulation and compound testing
- Learning production processes and quality control methods
- Supporting product development and optimization projects
- Conducting laboratory testing and data analysis
- Documenting research findings and results
- Collaborating with production and R&D teams`,
    requirements: [
      "Currently enrolled or recent graduate in Chemical Engineering, Materials Science, or related field",
      "Strong academic performance and technical foundation",
      "Eagerness to learn and hands-on mentality",
      "Basic English proficiency",
      "Available for 6-12 month internship commitment",
    ],
    benefits: [
      "Monthly internship allowance 4-6M VND",
      "Comprehensive on-the-job training",
      "Mentorship from experienced engineers",
      "Internship certificate upon completion",
      "Potential conversion to full-time position",
    ],
  },
}

export default function JobDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const job = jobListings[params.slug as keyof typeof jobListings]

  if (!job) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link href="/recruitment" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Openings
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-6 text-lg text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {job.location}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                {job.type}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                {job.salary}
              </div>
            </div>
            <Button size="lg" className="shadow-lg shadow-primary/20" asChild>
              <a href="mailto:hr@namdatrubber.com?subject=Application for {job.title}">Apply Now</a>
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">About This Role</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{job.fullDescription}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">What We're Looking For</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-8">
                  <h3 className="text-lg font-bold mb-4">What We Offer</h3>
                  <ul className="space-y-3">
                    {job.benefits.map((benefit, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <span className="text-secondary">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-8" asChild>
                    <a href="mailto:hr@namdatrubber.com?subject=Application for {job.title}">Apply Now</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
