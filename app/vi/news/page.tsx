import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tin Tức & Cập Nhật Ngành | Nam Đạt Rubber",
  description:
    "Cập nhật tin tức mới nhất, xu hướng thị trường và phát triển công nghiệp từ ngành cao su Việt Nam và Nam Đạt Rubber.",
}

const newsArticles = [
  {
    slug: "nhin-nhan-thi-truong-cao-su-2025",
    title: "Nhìn nhận Thị trường Cao su Thiên nhiên 2025: Động lực tăng trưởng và Cơ hội",
    excerpt:
      "Phân tích nhu cầu cao su toàn cầu dự kiến đạt 15 triệu tấn hàng năm. Đông Nam Á vẫn là nhà cung cấp hàng đầu, Việt Nam giữ 8% thị phần thế giới. Nhu cầu tăng từ ngành ô tô và sản xuất công nghiệp.",
    date: "15 Tháng 1, 2025",
    author: "Đội phân tích thị trường",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "Phân tích thị trường",
  },
  {
    slug: "tien-bo-cong-nghe-xu-ly-cao-su-ben-vung",
    title: "Tiến bộ Công nghệ Xử lý Cao su Bền vững",
    excerpt:
      "Nam Đạt áp dụng các hệ thống xử lý nước thải tiên tiến giảm tác động môi trường 45%. Kỹ thuật xử lý mới cải thiện chất lượng cao su đồng thời giảm tiêu thụ tài nguyên. Đầu tư R&D mang lại các loại cao su đạt chuẩn quốc tế.",
    date: "8 Tháng 1, 2025",
    author: "Bộ phận Công nghệ",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "Bền vững",
  },
  {
    slug: "xay-dung-chuoi-cung-ung-toan-cau",
    title: "Xây dựng Chuỗi Cung ứng Toàn cầu Kiên cường",
    excerpt:
      "Các nhà xuất khẩu cao su Việt Nam mạnh hóa mạng lưới logistics tới 30+ quốc gia. Chiến lược đa dạng hóa giảm rủi ro chuỗi cung ứng. Nam Đạt mở rộng sản lượng lên 15.000 tấn hàng năm, đáp ứng nhu cầu toàn cầu.",
    date: "28 Tháng 12, 2024",
    author: "Bộ phận Xuất khẩu",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "Logistics",
  },
]

export default function VietnameseNewsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-muted/50 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary mb-4">Tin Tức Mới Nhất</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cập nhật thông tin từ trung tâm ngành cao su Việt Nam.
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
                <span className="text-muted-foreground">Nổi bật</span>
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
                <Link href={`/vi/news/${newsArticles[0].slug}`}>Đọc bài viết đầy đủ</Link>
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
                      <Clock className="h-3 w-3" />5 phút đọc
                    </span>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.excerpt}</p>
                  <Button variant="link" className="px-0 font-bold group/link" asChild>
                    <Link href={`/vi/news/${article.slug}`}>
                      Xem thêm{" "}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Cập nhật Thông tin</h2>
          <p className="text-lg mb-8 opacity-90">
            Đăng ký nhận bản tin ngành hàng tháng với báo cáo thị trường và cập nhật bền vững.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Nhập email của bạn"
              className="flex-1 px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <Button variant="secondary" className="font-bold px-8">
              Đăng ký
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
