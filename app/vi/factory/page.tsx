import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Factory, Settings, Droplets, Thermometer, Search, Box } from "lucide-react"

const processSteps = [
  {
    title: "Thu gom nguyên liệu",
    description: "Mủ nước và mủ chén được thu gom từ các vườn cây bền vững hàng ngày.",
    icon: Droplets,
  },
  {
    title: "Làm sạch & Cán",
    description: "Cao su thô được rửa sơ bộ và cán qua các máy cán có độ chính xác cao để loại bỏ tạp chất.",
    icon: Settings,
  },
  {
    title: "Băm mủ",
    description: "Các máy băm tiên tiến tạo ra các hạt mủ nhỏ, tăng diện tích bề mặt để sấy hiệu quả.",
    icon: Factory,
  },
  {
    title: "Sấy nhiệt có kiểm soát",
    description: "Các hạt mủ được sấy trong các lò sấy hiện đại, kiểm soát nhiệt độ để đạt tiêu chuẩn TCVN.",
    icon: Thermometer,
  },
  {
    title: "Kiểm soát chất lượng",
    description:
      "Phòng thí nghiệm tại chỗ kiểm tra mọi lô hàng về hàm lượng tạp chất, tro, nitơ trước khi cấp chứng nhận.",
    icon: Search,
  },
  {
    title: "Đóng bánh & Đóng gói",
    description: "Cao su nguyên chất được nén thành các khối 33.33kg và hút chân không trong túi PE.",
    icon: Box,
  },
]

export default function VietnameseFactoryPage() {
  return (
    <main className="min-h-screen">
      <section className="relative h-[500px] flex items-center justify-center bg-black overflow-hidden">
        <Image
          src="/rubber-manufacturing-factory-machinery.jpg"
          alt="Nhà máy cao su Nam Đạt"
          fill
          sizes="100vw"
          className="object-cover opacity-50"
          priority
          quality={90}
        />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase">Quy trình sản xuất</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Kết hợp 8 ha cơ sở hạ tầng hiện đại với kỹ thuật cơ khí chính xác.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Cơ sở Đắk Nông</h2>
            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl uppercase">Chất lượng & Quy mô</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/5 rounded-3xl rotate-2"></div>
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/rubber-manufacturing-factory-machinery.jpg"
                  alt="Nhà máy cao su Nam Đạt tại Đắk Nông"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Được thành lập vào năm 2016, nhà máy của chúng tôi tại Thôn 1, Phường Cư Knia, Huyện Cư Jút đại diện cho
                cam kết của chúng tôi về sự xuất sắc trong công nghiệp.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">15.000t</p>
                  <p className="text-sm font-medium text-muted-foreground">Công suất hàng năm</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-primary">8 ha</p>
                  <p className="text-sm font-medium text-muted-foreground">Tổng diện tích</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl font-bold uppercase">Quy trình xử lý</h2>
            <p className="text-lg text-muted-foreground">
              Phương pháp tiếp cận bài bản trong chế biến cao su đảm bảo các thuộc tính kỹ thuật nhất quán.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <Card key={idx} className="border-none shadow-md">
                <CardContent className="p-8 space-y-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold">{step.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
