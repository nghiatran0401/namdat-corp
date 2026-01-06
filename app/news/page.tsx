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
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={newsArticles[0].image || "/placeholder.svg"}
                alt={newsArticles[0].title}
                fill
                className="object-cover"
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
              <Card
                key={article.slug}
                className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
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
                    <Link href={`/news/${article.slug}`}>
                      Read More{" "}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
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
