import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Briefcase, DollarSign, Clock, ArrowRight, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tuyển dụng - Nam Đạt Rubber | Gia nhập đội ngũ chúng tôi",
  description:
    "Cơ hội tuyển dụng tại Nam Đạt Rubber. Chúng tôi đang tìm kiếm những chuyên gia tài năng. Lương cạnh tranh và các chế độ phúc lợi hấp dẫn.",
}

const jobListings = [
  {
    id: "sales-executive",
    title: "Nhân viên Bán hàng - Sản phẩm Cao su Thiên nhiên",
    category: "Bán hàng & Marketing",
    location: "Thành phố Hồ Chí Minh",
    salary: "Cạnh tranh + Thưởng",
    type: "Toàn thời gian",
    posted: "2024-01-15",
    description:
      "Chúng tôi đang tìm kiếm một Nhân viên Bán hàng giàu kinh nghiệm để quản lý mối quan hệ khách hàng và thúc đẩy tăng trưởng doanh số cho các sản phẩm cao su thiên nhiên của chúng tôi.",
  },
  {
    id: "production-manager",
    title: "Quản lý Sản xuất",
    category: "Vận hành",
    location: "Nhà máy Đắk Nông",
    salary: "15-20 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-10",
    description:
      "Giám sát hoạt động sản xuất hàng ngày, đảm bảo tuân thủ các tiêu chuẩn chất lượng và quản lý hiệu quả đội sản xuất tại cơ sở sản xuất hiện đại của chúng tôi.",
  },
  {
    id: "quality-control",
    title: "Chuyên gia Kiểm soát Chất lượng",
    category: "Đảm bảo Chất lượng",
    location: "Nhà máy Đắk Nông",
    salary: "10-15 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-05",
    description:
      "Theo dõi chất lượng sản phẩm trong quá trình sản xuất, thực hiện thử nghiệm và duy trì hồ sơ đảm bảo tất cả sản phẩm đáp ứng tiêu chuẩn TCVN 3769:2016.",
  },
  {
    id: "export-specialist",
    title: "Chuyên gia Xuất khẩu",
    category: "Logistics & Xuất khẩu",
    location: "Thành phố Hồ Chí Minh",
    salary: "12-18 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-01",
    description:
      "Xử lý tài liệu xuất khẩu, phối hợp logistics và đảm bảo giao hàng trơn tru các sản phẩm cao su cho 30+ khách hàng quốc tế của chúng tôi.",
  },
  {
    id: "warehouse-supervisor",
    title: "Giám sát Kho hàng",
    category: "Logistics",
    location: "Nhà máy Đắk Nông",
    salary: "9-13 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2023-12-28",
    description:
      "Quản lý hoạt động kho hàng, kiểm soát hàng tồn kho và đảm bảo lưu trữ và phân phối hiệu quả các sản phẩm cao su thành phẩm.",
  },
  {
    id: "internship-chemical-eng",
    title: "Thực tập - Kỹ sư Hóa học",
    category: "Nghiên cứu & Phát triển",
    location: "Nhà máy Đắk Nông",
    salary: "4-6 triệu VND/tháng",
    type: "Thực tập (6-12 tháng)",
    posted: "2023-12-20",
    description:
      "Gia nhập đội R&D của chúng tôi và có được kinh nghiệm thực tế trong phát triển công thức cao su, phát triển sản phẩm và tối ưu hóa quy trình.",
  },
]

export default function VietnameseRecruitmentPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Gia nhập Nam Đạt Rubber</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Xây dựng sự nghiệp tại nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam
          </p>
        </div>
      </section>

      {/* About Careers Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Tại sao làm việc với chúng tôi</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Phát triển Sự nghiệp</h3>
                <p className="text-muted-foreground text-sm">
                  Cơ hội phát triển chuyên môn và thăng tiến trong một công ty đang phát triển
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Lương Cạnh tranh</h3>
                <p className="text-muted-foreground text-sm">
                  Gói lương hấp dẫn với thưởng hiệu suất và các chế độ phúc lợi
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Văn hóa Đội ngũ Tuyệt vời</h3>
                <p className="text-muted-foreground text-sm">
                  Làm việc trong môi trường hỗ trợ với các chuyên gia giàu kinh nghiệm
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Các vị trí đang tuyển</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Khám phá các vị trí sẵn có và tìm cơ hội sự nghiệp tiếp theo của bạn tại Nam Đạt Rubber
            </p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {jobListings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                          {job.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">{job.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Đăng: {new Date(job.posted).toLocaleDateString("vi-VN")}
                    </span>
                    <Button className="gap-2" asChild>
                      <Link href={`/vi/recruitment/${job.id}`}>
                        Xem Chi tiết <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Không tìm thấy vị trí của bạn?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Gửi cho chúng tôi CV của bạn và cho chúng tôi biết sự quan tâm của bạn. Chúng tôi luôn tìm kiếm những cá
            nhân tài năng.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="mailto:hr@namdatrubber.com">Gửi CV của bạn</a>
          </Button>
        </div>
      </section>
    </main>
  )
}
