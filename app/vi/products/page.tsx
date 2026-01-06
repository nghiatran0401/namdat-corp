import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const products = [
  {
    id: "svr-3l",
    name: "Cao su thiên nhiên SVR 3L",
    shortName: "SVR 3L",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    description: "Cao su màu vàng sáng được chế biến từ mủ tươi. Nổi bật với độ đàn hồi và độ tinh khiết cao.",
    features: ["Màu sáng", "Độ tinh khiết cao", "Độ đàn hồi và độ giãn dài cao", "Chống lão hóa tốt"],
    category: "Hạng Cao Cấp",
  },
  {
    id: "svr-10",
    name: "Cao su thiên nhiên SVR 10",
    shortName: "SVR 10",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    description: "Cấp độ công nghiệp đa năng được chế biến từ mủ phụ. Cân bằng tuyệt vời giữa chi phí và hiệu suất.",
    features: ["Màu sáng", "Độ tinh khiết cao", "Độ đàn hồi và độ giãn dài cao", "Chống lão hóa tốt"],
    category: "Hạng Công Nghiệp",
  },
  {
    id: "svr-20",
    name: "Cao su thiên nhiên SVR 20",
    shortName: "SVR 20",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    description: "Cấp độ công nghiệp mạnh mẽ cho các ứng dụng hạng nặng yêu cầu khả năng chống mài mòn cao.",
    features: ["Màu sáng", "Độ tinh khiết cao", "Độ đàn hồi và độ giãn dài cao", "Chống lão hóa tốt"],
    category: "Hạng Công Nghiệp",
  },
  {
    id: "svr-cv-50",
    name: "Cao su thiên nhiên SVR CV 50",
    shortName: "CV 50",
    image: "/constant-viscosity-natural-rubber-cv-50-blocks.jpg",
    description: "Cao su có độ nhớt ổn định với các đặc tính độ nhớt ổn định cho các ứng dụng chuyên dụng.",
    features: ["Độ nhớt ổn định", "Độ linh hoạt cao", "Độ bám dính tốt", "Đặc tính chế biến xuất sắc"],
    category: "Hạng Đặc Chủng",
  },
  {
    id: "svr-cv-60",
    name: "Cao su thiên nhiên SVR CV 60",
    shortName: "CV 60",
    image: "/constant-viscosity-natural-rubber-cv-60-manufactur.jpg",
    description: "Cấp độ nhớt ổn định cao cấp cho các ứng dụng yêu cầu kiểm soát độ nhớt chính xác.",
    features: ["Độ nhớt ổn định", "Độ linh hoạt cao", "Độ bám dính tốt", "Đặc tính chế biến xuất sắc"],
    category: "Hạng Đặc Chủng",
  },
  {
    id: "compound-mixture",
    name: "Hợp chất - Cao su hỗn hợp",
    shortName: "Compound",
    image: "/compound-mixture-rubber-custom-blend-industrial.jpg",
    description: "Hỗn hợp cao su thiên nhiên và tổng hợp được thiết kế cho các yêu cầu công nghiệp cụ thể.",
    features: ["Công thức tùy chỉnh", "Thuộc tính tối ưu", "Hiệu quả chi phí", "Chất lượng nhất quán"],
    category: "Hạng Tùy Chỉnh",
  },
]

export default function VietnameseProductsPage() {
  return (
    <main className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance uppercase">
            Sản phẩm của chúng tôi
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cao su thiên nhiên kỹ thuật được sản xuất theo tiêu chuẩn TCVN 3769:2016 cho các ứng dụng công nghiệp toàn
            cầu.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {products.map((product, index) => (
              <Link
                key={product.id}
                href={`/vi/products/${product.id}`}
                className="block"
              >
                <Card className="group overflow-hidden hover:shadow-xl transition-all border-2 hover:border-primary/50 cursor-pointer h-full">
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      quality={85}
                      priority={index < 3}
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {product.category}
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                      <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                    </div>
                    <ul className="space-y-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-4 group/btn pointer-events-none">
                      Xem chi tiết
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Cần thông số kỹ thuật?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Tải về danh mục sản phẩm toàn diện của chúng tôi hoặc liên hệ với đội ngũ kỹ thuật để biết thêm chi tiết.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Tải danh mục (PDF)
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
              asChild
            >
              <Link href="/vi/contact">Yêu cầu báo giá</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
