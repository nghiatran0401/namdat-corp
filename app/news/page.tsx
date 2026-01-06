import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Latest News & Industry Updates | Nam Đạt Rubber",
  description:
    "Stay updated with the latest news, market trends, and industrial updates from the Vietnamese natural rubber industry and Nam Đạt Rubber's operations.",
  keywords: [
    "rubber industry news",
    "natural rubber market",
    "Vietnam rubber industry",
    "rubber market trends",
    "rubber export news",
  ],
  openGraph: {
    title: "Latest News & Industry Updates - Nam Đạt Rubber",
    description:
      "Stay updated with the latest news, market trends, and industrial updates from the Vietnamese natural rubber industry.",
    type: "website",
    url: "/news",
  },
  alternates: {
    canonical: "/news",
    languages: {
      "en-US": "/news",
      "vi-VN": "/vi/news",
    },
  },
}

const newsArticles = [
  {
    slug: "natural-rubber-market-trends-2025",
    title: "2025 Natural Rubber Market Outlook: Growth Drivers and Opportunities",
    excerpt:
      "Analysis of global rubber demand projected at 15 million metric tons annually. Southeast Asia strengthens position as leading supplier, with Vietnam capturing 8% of global market share. Increasing demand from automotive and industrial sectors.",
    date: "January 15, 2025",
    author: "Market Analysis Team",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "Market Analysis",
  },
  {
    slug: "sustainable-rubber-processing-innovations",
    title: "Advancements in Sustainable Rubber Processing Technology",
    excerpt:
      "Nam Dat implements cutting-edge wastewater treatment systems reducing environmental impact by 45%. New processing techniques improve rubber quality while minimizing resource consumption. Investment in R&D yields SVR grades meeting international ISO standards.",
    date: "January 8, 2025",
    author: "Technology Department",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "Sustainability",
  },
  {
    slug: "global-supply-chain-resilience",
    title: "Building Resilient Global Supply Chains in the Rubber Industry",
    excerpt:
      "Vietnamese rubber exporters strengthen logistics networks to 30+ countries. Diversification strategies reduce supply chain risks. Nam Dat expands capacity to 15,000 MT annually, meeting growing international demand for premium natural rubber.",
    date: "December 28, 2024",
    author: "Export Division",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "Logistics",
  },
  {
    slug: "svr-3l-premium-quality",
    title: "SVR 3L Premium Quality: Meeting International Standards",
    excerpt:
      "Nam Dat's SVR 3L meets TCVN 3769:2016 standards with 99.5% purity. The product is trusted by leading tire manufacturers worldwide. Strict quality control processes ensure consistency across all batches.",
    date: "December 20, 2024",
    author: "Quality Department",
    image: "/premium-svr-3l-natural-rubber-blocks-warehouse-sta.jpg",
    category: "Products",
  },
  {
    slug: "dak-nong-factory-expansion",
    title: "Dak Nong Factory Expansion: 30% Production Increase",
    excerpt:
      "Nam Dat invests 50 billion VND to expand production facility in Dak Nong. The new factory will increase capacity to 20,000 tons per year. Modern automation systems reduce operating costs and improve efficiency.",
    date: "December 10, 2024",
    author: "Production Department",
    image: "/natural-rubber-factory-heritage.jpg",
    category: "Investment",
  },
  {
    slug: "european-market-expansion",
    title: "International Partnership: Expanding European Markets",
    excerpt:
      "Nam Dat signs long-term export contracts with European partners. Vietnamese rubber products meet REACH and ISO standards. The agreement opens opportunities for 5,000 tons annual exports to premium markets.",
    date: "December 1, 2024",
    author: "Business Development",
    image: "/industrial-rubber-plantation-aerial-view.jpg",
    category: "Export",
  },
]

export default function NewsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-muted/50 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary mb-4">Latest News</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Insights and updates from the heart of Vietnam's rubber industry.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto mb-20">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-muted">
              <Image
                src={newsArticles[0].image || "/placeholder.jpg"}
                alt={newsArticles[0].title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
                quality={85}
                unoptimized
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-primary">
                <span>{newsArticles[0].category}</span>
                <span className="w-1 h-1 bg-border rounded-full" />
                <span className="text-muted-foreground">Featured</span>
              </div>
              <h2 className="text-4xl font-bold leading-tight">{newsArticles[0].title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{newsArticles[0].excerpt}</p>
              <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {newsArticles[0].date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {newsArticles[0].author}
                </div>
              </div>
              <Button asChild size="lg" className="font-bold">
                <Link href={`/news/${newsArticles[0].slug}`}>Read Full Article</Link>
              </Button>
            </div>
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {newsArticles.map((article) => (
              <Link href={`/news/${article.slug}`} key={article.slug} className="block">
                <Card
                  className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all cursor-pointer h-full"
                >
                  <div className="relative h-56 overflow-hidden bg-muted">
                    <Image
                      src={article.image || "/placeholder.jpg"}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110 z-0"
                      quality={85}
                      unoptimized
                      style={{ position: 'absolute', inset: 0 }}
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />5 min read
                      </span>
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.excerpt}</p>
                    <Button variant="link" className="px-0 font-bold group/link" asChild>
                      <span>
                        Read More{" "}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/link:translate-x-1 inline" />
                      </span>
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Placeholder */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to our industry newsletter for monthly market reports and sustainability updates.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <Button variant="secondary" className="font-bold px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
