import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react"
import { notFound } from "next/navigation"

export const dynamicParams = false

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

  "svr-3l-premium-quality": {
    title: "SVR 3L Premium Quality: Meeting International Standards",
    content: `
      <h2>Leading Quality Standards</h2>
      <p>Nam Dat's SVR 3L meets TCVN 3769:2016 standards with 99.5% purity, positioning the product at the forefront of the natural rubber industry. The product is trusted by leading tire manufacturers worldwide due to its consistency and high reliability.</p>
      
      <h2>Rigorous Quality Control Process</h2>
      <p>Each batch of SVR 3L undergoes a multi-stage inspection process:</p>
      <ul>
        <li><strong>Raw Material Inspection:</strong> Only premium rubber latex from certified rubber plantations is used</li>
        <li><strong>Precision Processing:</strong> Advanced processing technology ensures removal of impurities and moisture</li>
        <li><strong>Final Inspection:</strong> Each rubber block is tested for purity, elasticity, and mechanical properties</li>
        <li><strong>Certification:</strong> All products come with quality certificates and are fully traceable</li>
      </ul>
      
      <h2>Industrial Applications</h2>
      <p>SVR 3L is widely used in:</p>
      <ul>
        <li>Premium tire manufacturing for automobiles and trucks</li>
        <li>Medical product manufacturing requiring high purity</li>
        <li>Industrial products requiring superior mechanical properties</li>
        <li>Applications in aerospace and aviation industries</li>
      </ul>
      
      <h2>Competitive Advantages</h2>
      <p>With 99.5% purity and strict adherence to international standards, Nam Dat's SVR 3L delivers exceptional value to customers. The product ensures consistency between batches, making it easy for customers to integrate into their production processes.</p>
      
      <h2>Commitment to Continuous Improvement</h2>
      <p>Nam Dat continuously invests in research and development to enhance SVR 3L quality. We work closely with customers to understand their needs and develop customized solutions that meet specific requirements.</p>
    `,
    date: "December 20, 2024",
    author: "Quality Department",
    image: "/premium-svr-3l-natural-rubber-blocks-warehouse-sta.jpg",
    category: "Products",
  },

  "dak-nong-factory-expansion": {
    title: "Dak Nong Factory Expansion: 30% Production Increase",
    content: `
      <h2>Strategic Investment Project</h2>
      <p>Nam Dat has launched a factory expansion project in Dak Nong with a total investment of 50 billion VND. This project marks an important milestone in the company's long-term development strategy, aimed at meeting the growing demand from international markets.</p>
      
      <h2>Increased Production Capacity</h2>
      <p>The expanded factory will increase production capacity from 15,000 tons to 20,000 tons per year, representing a 30% increase. This allows Nam Dat to better meet the needs of existing customers and expand into new markets.</p>
      
      <h2>Modern Automation Systems</h2>
      <p>The project includes installation of advanced automation systems:</p>
      <ul>
        <li><strong>Automated Processing Systems:</strong> Reduce processing time and increase accuracy</li>
        <li><strong>Automated Quality Control Systems:</strong> Ensure consistent quality for every product</li>
        <li><strong>Smart Warehouse Management Systems:</strong> Optimize storage and transportation</li>
        <li><strong>IoT Monitoring Systems:</strong> Real-time monitoring and optimization of production processes</li>
      </ul>
      
      <h2>Economic and Environmental Benefits</h2>
      <p>The factory expansion not only increases productivity but also brings many benefits:</p>
      <ul>
        <li>Reduced operating costs through automation and higher energy efficiency</li>
        <li>Reduced environmental impact with advanced wastewater and emissions treatment systems</li>
        <li>Creation of 100 new jobs for the local community</li>
        <li>Promotion of local economic development through supply chains</li>
      </ul>
      
      <h2>Project Progress</h2>
      <p>The project is divided into 3 phases and is expected to be completed in 18 months. Phase 1 has been completed with site preparation and infrastructure construction. Phase 2 is underway with equipment installation, and Phase 3 will be trial operation and official commissioning.</p>
      
      <h2>Future Vision</h2>
      <p>The expanded factory in Dak Nong is part of Nam Dat's long-term plan to become a leading rubber manufacturer in the region. With increased capacity and modern technology, the company is ready to meet the growing demand from global markets.</p>
    `,
    date: "December 10, 2024",
    author: "Production Department",
    image: "/natural-rubber-factory-heritage.jpg",
    category: "Investment",
  },

  "european-market-expansion": {
    title: "International Partnership: Expanding European Markets",
    content: `
      <h2>Strategic Agreement</h2>
      <p>Nam Dat has signed long-term export contracts with leading partners in Europe, opening a new chapter in the company's international market expansion strategy. These agreements include commitments to export 5,000 tons of high-quality rubber annually to European markets.</p>
      
      <h2>International Standards Compliance</h2>
      <p>Nam Dat's rubber products fully meet Europe's stringent standards:</p>
      <ul>
        <li><strong>REACH Compliance:</strong> Full compliance with REACH regulations on chemicals</li>
        <li><strong>ISO Standards:</strong> Meeting ISO 9001 and ISO 14001 standards</li>
        <li><strong>TCVN 3769:2016:</strong> Compliance with internationally recognized Vietnamese standards</li>
        <li><strong>Sustainability Certification:</strong> Meeting requirements for sustainability and social responsibility</li>
      </ul>
      
      <h2>Strategic Partners</h2>
      <p>Nam Dat has established partnerships with leading companies in:</p>
      <ul>
        <li>Germany: Tire manufacturers and industrial product manufacturers</li>
        <li>France: Medical and industrial product companies</li>
        <li>Netherlands: European distributors and manufacturers</li>
        <li>United Kingdom: Industrial and manufacturing companies</li>
      </ul>
      
      <h2>Business Benefits</h2>
      <p>Expanding into European markets brings many benefits:</p>
      <ul>
        <li>Increased export revenue and market diversification</li>
        <li>Enhanced brand reputation in international markets</li>
        <li>Learning from European partners' standards and best practices</li>
        <li>Creating opportunities to develop new products for premium markets</li>
      </ul>
      
      <h2>Global Supply Chain</h2>
      <p>To meet demand from European markets, Nam Dat has strengthened its supply chain:</p>
      <ul>
        <li>Establishing direct shipping routes from Vietnam to European ports</li>
        <li>Partnering with leading logistics companies to ensure on-time delivery</li>
        <li>Setting up warehouses at strategic locations in Europe</li>
        <li>Deploying online order management and tracking systems</li>
      </ul>
      
      <h2>Future Outlook</h2>
      <p>With successful expansion into European markets, Nam Dat is considering opportunities to further expand into other markets such as North America and Asia-Pacific. The company is committed to continuing investment in quality, sustainability, and innovation to meet the needs of global customers.</p>
    `,
    date: "December 1, 2024",
    author: "Business Development",
    image: "/industrial-rubber-plantation-aerial-view.jpg",
    category: "Export",
  },
}

export async function generateStaticParams() {
  return Object.keys(newsArticles).map((slug) => ({
    slug,
  }))
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsArticles[slug];

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <article className="pb-16 sm:pb-20">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to News
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <header className="pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-muted/50 via-background to-background">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="space-y-6 sm:space-y-8">
              {/* Category Badge */}
              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs sm:text-sm font-bold uppercase tracking-widest rounded-full border border-primary/20">
                  {article.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-balance">
                {article.title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2 border-t border-border">
                <div className="flex items-center gap-2.5 text-sm sm:text-base text-muted-foreground">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <span className="font-medium">{article.date}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm sm:text-base text-muted-foreground">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <User className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <span className="font-medium">{article.author}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl -mt-8 sm:-mt-12 md:-mt-16 mb-12 sm:mb-16 md:mb-20">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-muted border border-border/50">
            <Image
              src={article.image || "/placeholder.jpg"}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              className="object-cover"
              priority
              quality={90}
              unoptimized
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="grid lg:grid-cols-[1fr_80px] gap-8 lg:gap-12 items-start">
            {/* Main Content */}
            <div
              className="prose prose-lg sm:prose-xl max-w-none 
                prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
                prose-h2:text-2xl sm:prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pt-8 prose-h2:border-t prose-h2:border-border prose-h2:first:mt-0 prose-h2:first:pt-0 prose-h2:first:border-0
                prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:text-base sm:prose-p:text-lg prose-p:leading-relaxed prose-p:text-muted-foreground prose-p:mb-6
                prose-strong:text-foreground prose-strong:font-bold
                prose-ul:my-6 prose-ul:space-y-3
                prose-li:text-base sm:prose-li:text-lg prose-li:text-muted-foreground prose-li:leading-relaxed
                prose-li:marker:text-primary
                prose-a:text-primary prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-muted-foreground
                prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8
                dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Sidebar Actions */}
            <aside className="lg:sticky lg:top-24 flex flex-row lg:flex-col gap-3 justify-center lg:justify-start pt-4 lg:pt-0">
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 lg:h-12 lg:w-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
                aria-label="Share article"
              >
                <Share2 className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 lg:h-12 lg:w-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
                aria-label="Bookmark article"
              >
                <Bookmark className="h-5 w-5" />
              </Button>
            </aside>
          </div>
        </div>

        {/* Related Articles / CTA Section */}
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl mt-16 sm:mt-20 md:mt-24 pt-12 sm:pt-16 border-t border-border">
          <div className="bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Learn More About Nam Đạt Rubber</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our premium natural rubber products and services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="font-bold" asChild>
                <Link href="/products">View Products</Link>
              </Button>
              <Button size="lg" variant="outline" className="font-bold" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}
