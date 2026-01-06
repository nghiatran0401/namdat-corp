import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react"
import { notFound } from "next/navigation"

const newsArticles: Record<string, any> = {
  "natural-rubber-market-trends-2025": {
    title: "2025 Natural Rubber Market Outlook: Growth Drivers and Opportunities",
    content: `
      <h2>Global Market Growth</h2>
      <p>The global natural rubber market is projected to reach 15 million metric tons annually by 2025, driven by increased demand from the automotive, industrial manufacturing, and healthcare sectors. Southeast Asia, particularly Vietnam, Thailand, and Indonesia, dominates rubber production, accounting for over 60% of global supply.</p>
      
      <h2>Vietnam's Strategic Position</h2>
      <p>Vietnam has emerged as a key player in the natural rubber industry, capturing approximately 8% of global market share. With modern processing facilities and commitment to sustainable harvesting practices, Vietnamese producers like Nam Dat are well-positioned to meet international demand for high-quality SVR grades.</p>
      
      <h2>Market Drivers</h2>
      <p><strong>Automotive Sector Growth:</strong> Electric vehicle production demands high-performance rubber compounds with superior durability and elasticity. SVR 3L, SVR 10, and SVR 20 grades are increasingly preferred for tire manufacturing.</p>
      
      <p><strong>Industrial Applications:</strong> Engineering applications in machinery, gaskets, seals, and conveyor belts continue to drive demand for specialty rubber grades. Compound mixture rubber and CV grades offer superior aging resistance and temperature stability.</p>
      
      <p><strong>Healthcare Expansion:</strong> Medical glove manufacturing remains a significant growth driver, with premium natural rubber latex in high demand globally.</p>
      
      <h2>Price Dynamics and Supply Chain</h2>
      <p>Recent market analysis shows natural rubber prices stabilizing around competitive levels. Diversified supply chains and improved logistics networks have reduced volatility, making long-term contracts more attractive for manufacturers worldwide. Nam Dat's 15,000 MT annual capacity positions the company to capitalize on this steady demand.</p>
      
      <h2>Sustainability as Competitive Advantage</h2>
      <p>International buyers increasingly prioritize sustainable sourcing. Vietnamese manufacturers investing in eco-friendly processing technologies, wastewater treatment systems, and fair-trade practices gain competitive advantages. Nam Dat's commitment to environmental protection and TCVN 3769:2016 compliance meets these stringent requirements.</p>
    `,
    date: "January 15, 2025",
    author: "Market Analysis Team",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "Market Analysis",
  },

  "sustainable-rubber-processing-innovations": {
    title: "Advancements in Sustainable Rubber Processing Technology",
    content: `
      <h2>Environmental Innovation at Nam Dat</h2>
      <p>Nam Dat Rubber has implemented cutting-edge wastewater treatment systems that reduce environmental impact by 45% compared to traditional processing methods. These innovations include advanced filtration, biological treatment, and zero-discharge protocols that exceed international environmental standards.</p>
      
      <h2>Advanced Processing Techniques</h2>
      <p>Modern rubber processing incorporates precision machinery that optimizes yield while maintaining superior quality. Our SVR (Standard Vietnamese Rubber) grades undergo rigorous multi-stage refinement ensuring consistent quality across all production batches. The TCVN 3769:2016 standard compliance guarantees international market acceptance.</p>
      
      <h2>Research & Development Breakthroughs</h2>
      <p>Continuous investment in R&D has yielded improvements in:</p>
      <ul>
        <li><strong>SVR Grade Consistency:</strong> Enhanced processing produces SVR 3L, SVR 10, and SVR 20 with minimal defects and superior mechanical properties</li>
        <li><strong>Specialty Compounds:</strong> Custom rubber blends tailored for specific industrial applications achieve 99.2% purity levels</li>
        <li><strong>Medical Grade Latex:</strong> Production of pharmaceutical-grade latex for medical gloves and healthcare applications</li>
      </ul>
      
      <h2>Energy Efficiency Gains</h2>
      <p>Implementation of smart factory systems has reduced energy consumption by 30%. Real-time monitoring, automated quality control, and predictive maintenance extend equipment lifespan while minimizing waste.</p>
      
      <h2>Future Technologies</h2>
      <p>Nam Dat continues exploring emerging technologies including IoT-enabled monitoring systems, AI-powered quality assurance, and blockchain-based supply chain transparency. These investments position Vietnamese rubber manufacturers at the forefront of industrial innovation.</p>
    `,
    date: "January 8, 2025",
    author: "Technology Department",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "Sustainability",
  },

  "global-supply-chain-resilience": {
    title: "Building Resilient Global Supply Chains in the Rubber Industry",
    content: `
      <h2>Supply Chain Transformation</h2>
      <p>The rubber industry has undergone significant transformation following recent global logistics challenges. Vietnamese exporters, including Nam Dat, have strengthened distribution networks spanning 30+ countries across North America, Europe, Asia-Pacific, and emerging markets.</p>
      
      <h2>Diversification Strategy</h2>
      <p>Smart diversification reduces dependency on single markets or logistics channels. Nam Dat's export strategy includes:</p>
      <ul>
        <li>Multiple shipping routes and freight partnerships</li>
        <li>Strategic warehouse locations in key markets</li>
        <li>Partnerships with logistics providers across different regions</li>
        <li>Inventory management systems optimizing delivery times</li>
      </ul>
      
      <h2>Capacity Expansion</h2>
      <p>Vietnam's rubber manufacturers have significantly expanded production capacity. Nam Dat's 8-hectare facility in Dak Nong Province processes 15,000 metric tons annually, positioning the company to meet growing international demand without supply disruptions.</p>
      
      <h2>Quality Consistency Across Borders</h2>
      <p>International standards compliance ensures consistent product quality regardless of destination. TCVN 3769:2016 certification and ISO protocols maintain buyer confidence in Vietnamese rubber exports, strengthening market position against competitors.</p>
      
      <h2>Long-Term Partnerships</h2>
      <p>Building lasting relationships with global partners creates mutual stability. Companies choosing Vietnamese suppliers like Nam Dat benefit from 10+ years of industry experience, proven reliability, and commitment to continuous improvement.</p>
      
      <h2>Future Outlook</h2>
      <p>As global demand for natural rubber continues rising, resilient supply chains become competitive advantages. Vietnamese manufacturers investing in infrastructure, technology, and sustainability will capture increasing market share in the years ahead.</p>
    `,
    date: "December 28, 2024",
    author: "Export Division",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "Logistics",
  },
}

export async function generateStaticParams() {
  return Object.keys(newsArticles).map((slug) => ({
    slug,
  }))
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = newsArticles[params.slug]

  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen pb-20">
      <article>
        {/* Article Header */}
        <header className="pt-12 pb-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary mb-8 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Link>
            <div className="space-y-6">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full">
                {article.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-balance">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-8 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="font-medium">{article.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{article.author}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 max-w-5xl -mt-10">
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 max-w-4xl mt-16">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
            <div
              className="prose prose-lg max-w-none prose-primary dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <aside className="lg:sticky lg:top-32 flex lg:flex-col gap-4">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-transparent">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-transparent">
                <Bookmark className="h-5 w-5" />
              </Button>
            </aside>
          </div>
        </div>
      </article>
    </main>
  )
}
