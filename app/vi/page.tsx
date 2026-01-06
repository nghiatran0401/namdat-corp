import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldCheck, Factory, Leaf, Users, Award, Zap, TrendingUp, Globe, ArrowRight } from "lucide-react"

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nam Đạt Rubber - Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam",
  description:
    "Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam. Xuất khẩu 30+ quốc gia. SVR 3L, SVR 10, SVR 20, CV50, CV60, Hỗn hợp. Sản lượng 15.000 tấn/năm. Đạt chuẩn TCVN 3769:2016.",
  keywords: [
    "cao su thiên nhiên",
    "SVR 3L",
    "SVR 10",
    "SVR 20",
    "CV50",
    "CV60",
    "nhà sản xuất cao su",
    "Việt Nam",
    "xuất khẩu cao su",
    "TCVN 3769:2016",
    "cao su công nghiệp",
    "sản xuất cao su",
  ],
  openGraph: {
    title: "Nam Đạt Rubber - Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam",
    description:
      "Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam. Xuất khẩu 30+ quốc gia. Sản lượng 15.000 tấn/năm.",
    type: "website",
    locale: "vi_VN",
    url: "/vi",
    images: [
      {
        url: "/industrial-rubber-plantation-aerial-view.jpg",
        width: 1200,
        height: 630,
        alt: "Nam Đạt Rubber - Vườn cao su thiên nhiên",
      },
    ],
  },
  alternates: {
    canonical: "/vi",
    languages: {
      "en-US": "/",
      "vi-VN": "/vi",
    },
  },
}

export default function VietnameseHomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] sm:min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
        <Image
          src="/industrial-rubber-plantation-aerial-view.jpg"
          alt="Vườn cao su thiên nhiên Nam Đạt tại Đắk Nông"
          fill
          className="object-cover opacity-50 scale-105 animate-in fade-in duration-1000"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background"></div>

        <div className="container relative z-10 px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 sm:px-4 backdrop-blur-md mb-6 sm:mb-8">
            <Globe className="h-3 w-3 sm:h-4 sm:w-4 text-accent shrink-0" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/90 leading-tight">
              <span className="hidden sm:inline">Xuất khẩu 30+ quốc gia • </span>Đạt chuẩn TCVN 3769:2016
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 tracking-tight text-white text-balance leading-[1.1]">
            Cao Su Thiên Nhiên <br />
            <span className="text-accent italic font-light">Phát Triển Bền Vững</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/85 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-light px-4">
            Nam Đạt là nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam với công nghệ tiên tiến, cam kết đối với tương
            lai bền vững và chất lượng quốc tế. Sản lượng 15.000 tấn/năm, phục vụ 30+ quốc gia trên toàn thế giới.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-xl h-12 sm:h-14 w-full sm:w-auto"
              asChild
            >
              <Link href="/vi/products" className="flex items-center justify-center gap-2">
                Khám phá sản phẩm <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white font-bold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg h-12 sm:h-14 w-full sm:w-auto"
              asChild
            >
              <Link href="/vi/contact">Yêu cầu báo giá</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="relative z-20 -mt-12 sm:-mt-16 container mx-auto px-4 sm:px-6 mb-16 sm:mb-20 md:mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 rounded-xl sm:rounded-2xl border border-border/50 bg-background shadow-xl sm:shadow-2xl overflow-hidden">
          {[
            { value: "10+", label: "Năm kinh nghiệm", icon: Award },
            { value: "15.000", label: "Tấn/năm sản lượng", icon: TrendingUp },
            { value: "30+", label: "Quốc gia xuất khẩu", icon: Globe },
            { value: "8 ha", label: "Diện tích nhà máy", icon: Factory },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8 text-center border-r border-border/30 last:border-r-0 hover:bg-muted/40 transition-all"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary mb-2 sm:mb-3" />
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-muted-foreground leading-tight px-1">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-background">
        <div className="container px-4 sm:px-6 mx-auto max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3 sm:mb-4">Tại sao chọn Nam Đạt</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance leading-tight">
              Đối tác tin cậy cho sản xuất cao cấp
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Với 10+ năm kinh nghiệm, chúng tôi cung cấp cao su thiên nhiên chất lượng quốc tế cho các nhà sản xuất
              toàn cầu
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Award,
                title: "Chất lượng xuất khẩu",
                description:
                  "Sản phẩm SVR 3L, SVR 10, SVR 20, CV50, CV60 đạt chuẩn TCVN 3769:2016 và các tiêu chuẩn quốc tế",
              },
              {
                icon: Factory,
                title: "Công nghệ hiện đại",
                description:
                  "Nhà máy 8 hectares trang bị máy móc tiên tiến, quy trình sản xuất tối ưu và xử lý nước thải công nghệ cao",
              },
              {
                icon: ShieldCheck,
                title: "Kiểm định chặt chẽ",
                description: "Mỗi lô sản phẩm được kiểm tra QC kỹ lưỡng và thử nghiệm theo đúng quy chuẩn quốc tế",
              },
              {
                icon: Zap,
                title: "Đầu tư R&D liên tục",
                description:
                  "Nhập kiến thức về công nghệ để phát triển sản phẩm cao cấp như Latex y tế và hỗn hợp đặc biệt",
              },
              {
                icon: Users,
                title: "Đội ngũ chuyên nghiệp",
                description: "Nhân viên có kinh nghiệm 10+ năm trong ngành cao su, sẵn sàng hỗ trợ khách hàng 24/7",
              },
              {
                icon: Leaf,
                title: "Phát triển bền vững",
                description:
                  "Cam kết bảo vệ môi trường, phát triển cộng đồng địa phương và sản xuất theo chuẩn sinh thái",
              },
            ].map((feature, i) => {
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

      {/* Core Values Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground/80">Giá trị cốt lõi</p>
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">4 Trụ cột phát triển Nam Đạt</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Uy tín", desc: "Cam kết đối với khách hàng và đối tác là ưu tiên hàng đầu" },
              { title: "Chất lượng", desc: "Mỗi sản phẩm đều thể hiện sự tâm huyết và chuyên nghiệp" },
              { title: "An toàn", desc: "Sức khỏe của nhân viên và người dùng là trách nhiệm tối cao" },
              { title: "Môi trường", desc: "Sản xuất xanh và bảo vệ hệ sinh thái là ưu tiên hàng đầu" },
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

      {/* Products Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Sản phẩm chính</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Cao su thiên nhiên đạt chuẩn quốc tế</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12 leading-relaxed">
            Từ SVR 3L đến CV 60, chúng tôi cung cấp đầy đủ các loại cao su phù hợp với mọi yêu cầu sản xuất của khách
            hàng trên toàn thế giới.
          </p>
          <Button size="lg" className="font-bold text-lg px-10 py-6 shadow-lg shadow-primary/20" asChild>
            <Link href="/vi/products" className="flex items-center gap-2">
              Xem tất cả sản phẩm <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Factory Showcase */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Nhà máy hiện đại</h2>
            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Cơ sở sản xuất tiên tiến</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/5 rounded-3xl rotate-2"></div>
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/rubber-manufacturing-factory-machinery.jpg"
                  alt="Nhà máy sản xuất cao su Nam Đạt tại Đắk Nông"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-8">

              <p className="text-lg text-muted-foreground leading-relaxed">
                Nhà máy Nam Đạt được xây dựng vào năm 2016, nằm tại Thôn 1, Phường Cư Knia, Huyện Cư Jút, Tỉnh Đắk Nông.
                Với quy mô 8 hectares và công suất 15.000 tấn/năm, chúng tôi trang bị đầy đủ công nghệ hiện đại để đáp
                ứng tiêu chuẩn quốc tế.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">Dây chuyền xử lý: SVR 3L, SVR 10, CV50/60, Hỗn hợp, Latex</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">Hệ thống xử lý nước thải công nghệ cao</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">Phòng kiểm nghiệm đạt chuẩn quốc tế</span>
                </div>
              </div>

              <Button asChild className="w-full sm:w-auto shadow-lg shadow-primary/20">
                <Link href="/vi/factory">Tìm hiểu thêm về nhà máy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Cần tư vấn về cao su?</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
            Liên hệ với đội ngũ chuyên gia Nam Đạt ngay hôm nay. Chúng tôi sẵn sàng hỗ trợ bạn tìm giải pháp cao su tốt
            nhất cho nhu cầu sản xuất của mình.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="font-bold text-lg px-10 py-6 shadow-lg shadow-primary/20" asChild>
              <Link href="/vi/contact">Liên hệ ngay</Link>
            </Button>
            <Button size="lg" variant="outline" className="font-bold text-lg px-10 py-6 bg-transparent" asChild>
              <Link href="tel:+842888899979">Gọi: +84 28 8889 9979</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
