import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Download, Package } from "lucide-react"
import { notFound } from "next/navigation"

const productData: Record<string, any> = {
  "svr-3l": {
    name: "Cao su Thiên nhiên SVR 3L",
    shortName: "SVR 3L",
    fullName: "Cao su Thiên nhiên SVR 3L chất lượng cao được sản xuất ở Việt Nam",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "CAO SU THIÊN NHIÊN",
    definition: {
      title: "ĐỊNH NGHĨA CAO SU THIÊN NHIÊN SVR 3L",
      content:
        "SVR 3L (tương đương với TSR 3L) là cao su thiên nhiên dạng hạt chất lượng cao được sản xuất phổ biến ở Việt Nam. Nguồn nguyên liệu thô cho sản xuất cao su thiên nhiên SVR 3L là cao su non. Cao su non được chia thành hai nguồn chính: từ các vườn cao su của các công ty nhà nước và cao su non mua từ các nông dân nhỏ, nông dân lớn và các thương nhân.",
    },
    application: {
      title: "ỨNG DỤNG",
      content:
        "Để đáp ứng tiêu chuẩn sản phẩm L hoặc 3L, phải thỏa mãn các đặc tính quan trọng như Po, màu sắc (Lovibond), hàm lượng bụi, giữ lại được quy định trong TCVN 3769:2016. Với đặc tính thông số Po cao (PO > 35), sản phẩm cao su thiên nhiên SVR 3L được áp dụng cho các sản phẩm yêu cầu độ đàn hồi cao cũng như khả năng chống xước cao.",
      useCases: [
        "Lốp xe ô tô và linh kiện ô tô",
        "Dây đai và cáp động lực",
        "Ruột xe đạp",
        "Đệm và ốp cao su",
        "Giày dép cao cấp",
        "Thiết bị y tế",
        "Keo dán kỹ thuật",
        "Linh kiện ngành điện tử",
      ],
    },
    highlights: ["Màu sắc sáng", "Độ đàn hồi và giãn cao", "Chống lão hóa nhiệt độ tốt", "Độ tinh khiết cao"],
    technicalSpecs: [
      { parameter: "Hàm lượng tạp chất giữ lại trên sàng 45μm", unit: "% m/m", limit: "0.03 Max" },
      { parameter: "Hàm lượng tro", unit: "% m/m", limit: "0.50 Max" },
      { parameter: "Hàm lượng nitơ", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Hàm lượng chất bay hơi", unit: "% m/m", limit: "0.80 Max" },
      { parameter: "Độ đàn hồi cuối cùng (Po)", unit: "Chỉ số", limit: "35 Min" },
      { parameter: "Chỉ số giữ lại độ dẻo (PRI)", unit: "Chỉ số", limit: "60 Min" },
      { parameter: "Chỉ số màu Lovibond", unit: "Đơn", limit: "6 Max" },
      { parameter: "Độ nhớt Mooney ML (1′+4′) 100°C", unit: "-", limit: "-" },
    ],
    production: {
      title: "QUY TRÌNH SẢN XUẤT CAO SU SVR 3L CỦA CÔNG TY NAM ĐẠT",
      content:
        "SVR 3L được sản xuất hoàn toàn từ cao su non từ các vườn cao su theo tiêu chuẩn Việt Nam (TCVN: 3769). Cao su non được bảo quản bằng amoniac hoặc natri sunfitơ. Cao su sau đó được đông tụ bằng axit formic, tiếp theo là cắt nhỏ bằng cách đi qua máy cuộn, hệ thống rửa và máy cắt nhỏ. Sau khi các hạt được sấy khô, chúng sẽ được nén lại thành khối và đóng gói trong túi polyetylen. Cao su SVR 3L tiêu chuẩn là cao su màu sáng với hàm lượng bụi thấp và không có mùi. Cao su Thiên nhiên SVR 3L (TSR 3L) phải được lưu thông trong kho đã che phủ, khô ráo và mát mẻ, được bảo vệ khỏi ánh sáng trực tiếp, mưa, bụi, côn trùng và các loại côn trùng khác, và tác động mạnh trong quá trình lưu trữ, vận chuyển và xếp dỡ.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam, Cao su Thiên nhiên, TCVN",
      weight: "33.33 kg/bale",
      dimensions: {
        length: "670 mm ± 20mm",
        width: "330 mm ± 20mm",
        height: "330 mm ± 20mm",
      },
      packaging: "Pallet gỗ; Đóng gói co lại; Đóng gói bale lỏng",
      payment: "L/C, D/A, D/P, T/T, Western Union, Các hình thức thanh toán khác",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Đơn hàng tối thiểu: 20 tấn",
    },
  },
  "svr-10": {
    name: "Cao su Thiên nhiên SVR 10",
    shortName: "SVR 10",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "CAO SU THIÊN NHIÊN",
    definition: {
      title: "ĐỊNH NGHĨA CAO SU THIÊN NHIÊN SVR 10",
      content:
        "SVR 10 là cao su thiên nhiên dạng hạt với độ tinh khiết cao hơn SVR 3L. Sản phẩm này phù hợp cho các ứng dụng đòi hỏi độ bền cao và hiệu suất tốt hơn. SVR 10 được sản xuất theo quy trình chặt chẽ và đạt tiêu chuẩn quốc tế TCVN 3769:2016.",
      content2:
        "SVR 10 có tính chất cơ học tốt hơn so với SVR 3L, phù hợp cho các sản phẩm công nghiệp yêu cầu độ bền cao như dây đai truyền động, lốp chất lượng cao và các linh kiện ô tô phức tạp.",
    },
    application: {
      title: "ỨNG DỤNG",
      content:
        "SVR 10 được sử dụng rộng rãi trong các ứng dụng công nghiệp đòi hỏi độ bền cao, chống xước và độ đàn hồi ổn định.",
      useCases: [
        "Lốp xe ô tô hạng cao",
        "Dây đai công nghiệp",
        "Ống cao su",
        "Gasket và seal",
        "Linh kiện máy công nghiệp",
        "Linh kiện ô tô cao cấp",
        "Sản phẩm chịu lực cao",
      ],
    },
    highlights: ["Độ tinh khiết cao", "Độ bền cơ học tuyệt vời", "Chống xước tốt", "Ổn định về nhiệt độ"],
    technicalSpecs: [
      { parameter: "Hàm lượng tạp chất giữ lại trên sàng 45μm", unit: "% m/m", limit: "0.05 Max" },
      { parameter: "Hàm lượng tro", unit: "% m/m", limit: "0.45 Max" },
      { parameter: "Hàm lượng nitơ", unit: "% m/m", limit: "0.50 Max" },
      { parameter: "Hàm lượng chất bay hơi", unit: "% m/m", limit: "0.70 Max" },
      { parameter: "Độ đàn hồi cuối cùng (Po)", unit: "Chỉ số", limit: "40 Min" },
      { parameter: "Chỉ số giữ lại độ dẻo (PRI)", unit: "Chỉ số", limit: "65 Min" },
      { parameter: "Chỉ số màu Lovibond", unit: "Đơn", limit: "5 Max" },
    ],
    production: {
      title: "QUY TRÌNH SẢN XUẤT CAO SU SVR 10",
      content:
        "SVR 10 được sản xuất với quy trình chặt chẽ hơn SVR 3L. Các bước bao gồm làm sạch cao su non, lọc cẩn thận, đông tụ, cắt nhỏ, rửa, sấy và nén. Mỗi bước đều được kiểm soát chất lượng kỹ lưỡng để đảm bảo sản phẩm đạt tiêu chuẩn quốc tế.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam, Cao su Thiên nhiên, TCVN",
      weight: "33.33 kg/bale",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Đơn hàng tối thiểu: 20 tấn",
    },
  },
  "svr-20": {
    name: "Cao su Thiên nhiên SVR 20",
    shortName: "SVR 20",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "CAO SU THIÊN NHIÊN",
    definition: {
      title: "ĐỊNH NGHĨA CAO SU THIÊN NHIÊN SVR 20",
      content:
        "SVR 20 là cao su thiên nhiên dạng hạt với hàm lượng tạp chất được kiểm soát tương đối. Sản phẩm này là sự cân bằng giữa giá cả và chất lượng, phù hợp cho các ứng dụng công nghiệp đa dạng. SVR 20 vẫn đáp ứng các tiêu chuẩn quốc tế TCVN 3769:2016.",
    },
    application: {
      title: "ỨNG DỤNG",
      content:
        "SVR 20 được sử dụng rộng rãi trong các ứng dụng công nghiệp chung, cung cấp sự cân bằng tốt giữa hiệu suất và chi phí.",
      useCases: [
        "Lốp xe thường",
        "Ống cao su",
        "Dây đai công nghiệp",
        "Sản phẩm dùng một lần",
        "Linh kiện công nghiệp chung",
        "Sản phẩm dâu hàn",
      ],
    },
    highlights: ["Giá thành hợp lý", "Chất lượng ổn định", "Độ bền tốt", "Phù hợp cho ứng dụng công nghiệp"],
    technicalSpecs: [
      { parameter: "Hàm lượng tạp chất giữ lại trên sàng 45μm", unit: "% m/m", limit: "0.10 Max" },
      { parameter: "Hàm lượng tro", unit: "% m/m", limit: "0.55 Max" },
      { parameter: "Hàm lượng nitơ", unit: "% m/m", limit: "0.65 Max" },
      { parameter: "Chỉ số màu Lovibond", unit: "Đơn", limit: "7 Max" },
    ],
    production: {
      title: "QUY TRÌNH SẢN XUẤT CAO SU SVR 20",
      content:
        "SVR 20 được sản xuất theo quy trình tiêu chuẩn với kiểm soát chất lượng đủ để đảm bảo sản phẩm đáp ứng tiêu chuẩn TCVN. Sản phẩm thích hợp cho các ứng dụng công nghiệp chung.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam, Cao su Thiên nhiên, TCVN",
      weight: "33.33 kg/bale",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Đơn hàng tối thiểu: 20 tấn",
    },
  },
  "cv-50": {
    name: "Cao su Thiên nhiên SVR CV 50",
    shortName: "CV 50",
    image: "/constant-viscosity-natural-rubber-cv-50-blocks.jpg",
    category: "CAO SU ĐỘ VAN ỔN ĐỊNH",
    definition: {
      title: "ĐỊNH NGHĨA CAO SU THIÊN NHIÊN CV 50",
      content:
        "CV 50 (Constant Viscosity 50) là cao su thiên nhiên được xử lý để duy trì độ nhớt hằng số. Sản phẩm này đặc biệt hữu ích cho các ứng dụng yêu cầu tính chất cơ học nhất quán và có thể dự đoán được.",
    },
    application: {
      title: "ỨNG DỤNG",
      content: "CV 50 được sử dụng cho các ứng dụng yêu cầu độ nhớt ổn định và tính chất cơ học nhất quán.",
      useCases: ["Lốp cao cấp", "Sản phẩm kỹ thuật cao", "Linh kiện chính xác", "Sản phẩm y tế"],
    },
    highlights: ["Độ nhớt ổn định", "Chất lượng nhất quán", "Hiệu suất dự đoán được"],
    technicalSpecs: [
      { parameter: "Độ nhớt Mooney (ML 1+4 @ 100°C)", unit: "MU", limit: "50 ± 5" },
      { parameter: "Hàm lượng tạp chất", unit: "% m/m", limit: "0.05 Max" },
      { parameter: "Chỉ số màu Lovibond", unit: "Đơn", limit: "5 Max" },
    ],
    production: {
      title: "QUY TRÌNH SẢN XUẤT CAO SU CV 50",
      content:
        "CV 50 được sản xuất với kiểm soát quá trình chặt chẽ để duy trì độ nhớt hằng số. Sản phẩm được kiểm tra kỹ lưỡng trong suốt quá trình sản xuất.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam, Cao su Thiên nhiên, TCVN",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Đơn hàng tối thiểu: 20 tấn",
    },
  },
  "cv-60": {
    name: "Cao su Thiên nhiên SVR CV 60",
    shortName: "CV 60",
    image: "/constant-viscosity-natural-rubber-cv-60-manufactur.jpg",
    category: "CAO SU ĐỘ VAN ỔN ĐỊNH",
    definition: {
      title: "ĐỊNH NGHĨA CAO SU THIÊN NHIÊN CV 60",
      content:
        "CV 60 là cao su thiên nhiên với độ nhớt ổn định ở mức 60 MU. Sản phẩm này là phiên bản độ nhớt cao hơn của dòng CV, phù hợp cho các ứng dụng đòi hỏi độ nhớt cao hơn và độ bền cơ học tốt hơn.",
    },
    application: {
      title: "ỨNG DỤNG",
      content: "CV 60 được sử dụng cho các ứng dụng công nghiệp yêu cầu độ nhớt cao và tính chất cơ học tuyệt vời.",
      useCases: ["Lốp cao cấp", "Sản phẩm chịu lực cao", "Linh kiện ô tô cao cấp", "Sản phẩm kỹ thuật"],
    },
    highlights: ["Độ nhớt cao ổn định", "Chất lượng cơ học tuyệt vời", "Hiệu suất dự đoán được", "Độ bền cao"],
    technicalSpecs: [
      { parameter: "Độ nhớt Mooney (ML 1+4 @ 100°C)", unit: "MU", limit: "60 ± 5" },
      { parameter: "Hàm lượng tạp chất", unit: "% m/m", limit: "0.05 Max" },
      { parameter: "Chỉ số màu Lovibond", unit: "Đơn", limit: "6 Max" },
    ],
    production: {
      title: "QUY TRÌNH SẢN XUẤT CAO SU CV 60",
      content:
        "CV 60 được sản xuất với kiểm soát quá trình rất chặt chẽ để duy trì độ nhớt ở mức 60 MU. Sản phẩm được kiểm tra kỹ lưỡng và thử nghiệm định kỳ.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam, Cao su Thiên nhiên, TCVN",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Đơn hàng tối thiểu: 20 tấn",
    },
  },
  "hop-chat-cao-su": {
    name: "Hỗn hợp - Cao su Trộn",
    shortName: "Hỗn hợp",
    image: "/compound-mixture-rubber-custom-blend-industrial.jpg",
    category: "CAO SU TRỘN",
    definition: {
      title: "ĐỊNH NGHĨA HỖN HỢP CAO SU",
      content:
        "Hỗn hợp cao su được thiết kế tùy chỉnh để đáp ứng các yêu cầu ứng dụng cụ thể. Sản phẩm này kết hợp cao su thiên nhiên với các chất phụ gia để cải thiện hiệu suất.",
    },
    application: {
      title: "ỨNG DỤNG",
      content: "Hỗn hợp cao su được sử dụng cho các ứng dụng đặc biệt yêu cầu các tính chất tùy chỉnh.",
      useCases: [
        "Sản phẩm tùy chỉnh",
        "Ứng dụng công nghiệp đặc biệt",
        "Sản phẩm y tế cao cấp",
        "Linh kiện công nghiệp chuyên dụng",
      ],
    },
    highlights: ["Có thể tùy chỉnh", "Hiệu suất cao", "Đáp ứng yêu cầu cụ thể"],
    technicalSpecs: [{ parameter: "Tùy theo yêu cầu", unit: "-", limit: "Tùy chỉnh" }],
    production: {
      title: "QUY TRÌNH SẢN XUẤT HỖN HỢP CAO SU",
      content:
        "Hỗn hợp cao su được sản xuất theo công thức tùy chỉnh. Nam Đạt làm việc với khách hàng để phát triển các hỗn hợp đáp ứng các yêu cầu ứng dụng cụ thể.",
    },
    specifications: {
      placeOfOrigin: "Sản xuất tại Việt Nam",
      delivery: "FOB, CIF, CFR",
      moq: "Đơn hàng tối thiểu: Tương thương",
    },
  },
}

export async function generateStaticParams() {
  return Object.keys(productData).map((slug) => ({
    slug,
  }))
}

export default async function VietnameseProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = productData[slug]

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <section className="py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/vi" className="hover:text-primary">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/vi/products" className="hover:text-primary">
              Sản phẩm
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.shortName}</span>
          </div>
        </div>
      </section>

      {/* Product Hero */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wider">
                {product.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">{product.name}</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">{product.definition.content}</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="font-bold" asChild>
                  <Link href="/vi/contact">Yêu cầu báo giá</Link>
                </Button>
                <Button size="lg" variant="outline" className="font-bold bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Dữ liệu kỹ thuật
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {product.highlights?.map((highlight: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium">{highlight}</span>
              </div>
            ))}
          </div>

          {/* Specifications Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Specs Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Thông số kỹ thuật
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground">Xuất xứ:</dt>
                    <dd className="text-muted-foreground">{product.specifications.placeOfOrigin}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Tiêu chuẩn:</dt>
                    <dd className="text-muted-foreground">{product.specifications.standard}</dd>
                  </div>
                  {product.specifications.weight && (
                    <div>
                      <dt className="font-semibold text-foreground">Trọng lượng:</dt>
                      <dd className="text-muted-foreground">{product.specifications.weight}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            {/* Packaging Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Thông tin vận chuyển
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground">Vận chuyển:</dt>
                    <dd className="text-muted-foreground">{product.specifications.delivery}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Đơn hàng tối thiểu:</dt>
                    <dd className="text-muted-foreground font-bold text-primary">{product.specifications.moq}</dd>
                  </div>
                  {product.specifications.payment && (
                    <div>
                      <dt className="font-semibold text-foreground">Thanh toán:</dt>
                      <dd className="text-muted-foreground">{product.specifications.payment}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>
          </div>

          {/* Applications */}
          {product.application && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-6">{product.application.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.application.content}</p>
              {product.application.useCases && (
                <ul className="grid md:grid-cols-2 gap-4">
                  {product.application.useCases.map((useCase: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{useCase}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Technical Specifications */}
          {product.technicalSpecs && product.technicalSpecs.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-6">Thông số Kỹ thuật</h2>
              <p className="text-muted-foreground mb-6">
                Tiêu chuẩn chất lượng theo <strong>{product.specifications.standard}</strong>
              </p>
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Thông số</th>
                        <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Đơn vị</th>
                        <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">Yêu cầu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {product.technicalSpecs.map((spec: any) => (
                        <tr key={spec.parameter} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 font-medium">{spec.parameter}</td>
                          <td className="px-6 py-4 text-muted-foreground">{spec.unit}</td>
                          <td className="px-6 py-4 font-bold text-primary">{spec.limit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* Production Process */}
          {product.production && (
            <div className="bg-muted/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">{product.production.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{product.production.content}</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Quan tâm đến {product.shortName}?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Liên hệ với chúng tôi ngay hôm nay để nhận báo giá và tư vấn chi tiết.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/vi/contact">Yêu cầu báo giá ngay</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
