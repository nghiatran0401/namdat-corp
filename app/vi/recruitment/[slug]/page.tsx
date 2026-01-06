import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, MapPin, Clock, DollarSign } from "lucide-react"

const jobListings = {
  "sales-executive": {
    title: "Nhân viên Bán hàng - Sản phẩm Cao su Thiên nhiên",
    location: "Thành phố Hồ Chí Minh",
    salary: "Cạnh tranh + Thưởng",
    type: "Toàn thời gian",
    posted: "2024-01-15",
    description:
      "Chúng tôi đang tìm kiếm một Nhân viên Bán hàng giàu kinh nghiệm để quản lý mối quan hệ khách hàng và thúc đẩy tăng trưởng doanh số cho các sản phẩm cao su thiên nhiên của chúng tôi.",
    fullDescription: `Là Nhân viên Bán hàng tại Nam Đạt Rubber, bạn sẽ chịu trách nhiệm về:
- Phát triển và duy trì mối quan hệ với các khách hàng chính
- Xác định cơ hội kinh doanh mới trên thị trường trong nước và xuất khẩu
- Quản lý các pipeline bán hàng và đạt các mục tiêu hàng tháng/quý
- Trình bày các giải pháp sản phẩm cho các khách hàng tiềm năng
- Hợp tác với các đội sản xuất và logistics
- Tham dự các hội thảo ngành và triển lãm thương mại`,
    requirements: [
      "3+ năm kinh nghiệm bán hàng trong ngành cao su hoặc hóa chất",
      "Kỹ năng giao tiếp tiếng Anh mạnh (cả viết và nói)",
      "Kinh nghiệm với các thủ tục xuất nhập khẩu",
      "Khả năng xây dựng và duy trì mối quan hệ khách hàng dài hạn",
      "Giấy phép lái xe hợp lệ",
    ],
    benefits: [
      "Gói lương cạnh tranh",
      "Thưởng hiệu suất hàng năm",
      "Bảo hiểm sức khỏe",
      "Cơ hội phát triển chuyên môn",
      "Thời gian làm việc linh hoạt",
    ],
  },
  "production-manager": {
    title: "Quản lý Sản xuất",
    location: "Nhà máy Đắk Nông",
    salary: "15-20 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-10",
    description:
      "Giám sát hoạt động sản xuất hàng ngày, đảm bảo tuân thủ các tiêu chuẩn chất lượng và quản lý hiệu quả đội sản xuất tại cơ sở sản xuất hiện đại của chúng tôi.",
    fullDescription: `Lãnh đạo các hoạt động sản xuất tại cơ sở Đắk Nông hiện đại của chúng tôi. Trách nhiệm bao gồm:
- Lập kế hoạch và lên lịch trình các lô sản xuất hàng ngày
- Theo dõi các chỉ số chất lượng và tuân thủ TCVN
- Quản lý và phát triển các thành viên của đội sản xuất
- Khắc phục các sự cố sản xuất và triển khai giải pháp
- Tối ưu hóa hiệu suất sản xuất và giảm lãng phí
- Phối hợp với các bộ phận kiểm soát chất lượng và logistics`,
    requirements: [
      "5+ năm kinh nghiệm quản lý sản xuất",
      "Kiến thức về các quy trình sản xuất cao su",
      "Khả năng lãnh đạo đội ngũ mạnh",
      "Kinh nghiệm tuân thủ tiêu chuẩn TCVN 3769:2016",
      "Bằng cấp Kỹ sư hoặc lĩnh vực liên quan",
    ],
    benefits: [
      "Lương cạnh tranh 15-20M VND/tháng",
      "Thưởng hiệu suất (tối đa 3 tháng)",
      "Hỗ trợ nhà ở hoặc trợ cấp",
      "Bảo hiểm sức khỏe",
      "Phát triển chuyên môn",
    ],
  },
  "quality-control": {
    title: "Chuyên gia Kiểm soát Chất lượng",
    location: "Nhà máy Đắk Nông",
    salary: "10-15 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-05",
    description:
      "Theo dõi chất lượng sản phẩm trong quá trình sản xuất, thực hiện thử nghiệm và duy trì hồ sơ đảm bảo tất cả sản phẩm đáp ứng tiêu chuẩn TCVN 3769:2016.",
    fullDescription: `Đảm bảo cam kết của Nam Đạt đối với sự xuất sắc về chất lượng. Vai trò của bạn sẽ liên quan:
- Tiến hành kiểm tra chất lượng trong quá trình và sản phẩm cuối cùng
- Thực hiện thử nghiệm vật lý và hóa học trên các mẫu cao su
- Duy trì hồ sơ kiểm soát chất lượng chi tiết và tài liệu
- Xác định các vấn đề chất lượng và phối hợp các hành động khắc phục
- Đào tạo nhân viên sản xuất về các quy trình chất lượng
- Hỗ trợ tuân thủ các tiêu chuẩn ISO và TCVN`,
    requirements: [
      "2+ năm kinh nghiệm kiểm soát chất lượng hoặc thử nghiệm phòng lab",
      "Quen thuộc với các phương pháp thử nghiệm cao su",
      "Kỹ năng chú ý chi tiết và phân tích",
      "Khả năng sử dụng các thiết bị kiểm soát chất lượng",
      "Bằng trung học phổ thông trở lên",
    ],
    benefits: [
      "Bảo hiểm sức khỏe",
      "Trợ cấp ăn cơm",
      "Đào tạo chuyên môn trong các tiêu chuẩn chất lượng",
      "Bồi thường làm thêm giờ",
      "Thiết bị an toàn được cung cấp",
    ],
  },
  "export-specialist": {
    title: "Chuyên gia Xuất khẩu",
    location: "Thành phố Hồ Chí Minh",
    salary: "12-18 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2024-01-01",
    description:
      "Xử lý tài liệu xuất khẩu, phối hợp logistics và đảm bảo giao hàng trơn tru các sản phẩm cao su cho 30+ khách hàng quốc tế của chúng tôi.",
    fullDescription: `Hỗ trợ các hoạt động toàn cầu của Nam Đạt với tư cách là Chuyên gia Xuất khẩu:
- Chuẩn bị và xác minh tài liệu xuất khẩu và mẫu hải quan
- Phối hợp với các hãng tàu và nhà cung cấp dịch vụ logistics
- Theo dõi lô hàng và đảm bảo giao hàng đúng thời hạn
- Quản lý các mã HS và quy định tuân thủ xuất khẩu
- Liên lạc với các khách hàng quốc tế về các lô hàng
- Duy trì hồ sơ xuất khẩu và giải quyết các vấn đề vận chuyển`,
    requirements: [
      "3+ năm kinh nghiệm xuất nhập khẩu",
      "Kiến thức chuyên sâu về các mã HS và quy định xuất khẩu",
      "Kỹ năng tổ chức và giao tiếp mạnh",
      "Kinh nghiệm với phần mềm vận chuyển và hệ thống ERP",
      "Thành thạo tiếng Anh (trung bình trở lên)",
    ],
    benefits: [
      "Gói lương cạnh tranh 12-18M VND/tháng",
      "Cấu trúc thưởng dựa trên hiệu suất",
      "Cơ hội thăng tiến sự nghiệp",
      "Tiếp xúc quốc tế và đào tạo",
      "Bảo hiểm sức khỏe",
    ],
  },
  "warehouse-supervisor": {
    title: "Giám sát Kho hàng",
    location: "Nhà máy Đắk Nông",
    salary: "9-13 triệu VND/tháng",
    type: "Toàn thời gian",
    posted: "2023-12-28",
    description:
      "Quản lý hoạt động kho hàng, kiểm soát hàng tồn kho và đảm bảo lưu trữ và phân phối hiệu quả các sản phẩm cao su thành phẩm.",
    fullDescription: `Lãnh đạo các hoạt động kho hàng của chúng tôi tại cơ sở Đắk Nông:
- Quản lý các hoạt động kho hàng hàng ngày và giám sát đội ngũ
- Duy trì hồ sơ hàng tồn kho chính xác và kiểm soát
- Phối hợp việc nhận, lưu trữ và vận chuyển sản phẩm
- Triển khai các quy trình an toàn kho hàng
- Tối ưu hóa hiệu quả lưu trữ và vòng quay sản phẩm
- Báo cáo các chỉ số hàng tồn kho và giải quyết các sai lệch`,
    requirements: [
      "3+ năm kinh nghiệm quản lý kho hàng",
      "Kỹ năng quản lý hàng tồn kho và tổ chức mạnh",
      "Khả năng lãnh đạo và phối hợp đội ngũ",
      "Kiến thức về an toàn kho hàng và các quy trình",
      "Khả năng thể chất cho công việc thực địa thỉnh thoảng",
    ],
    benefits: [
      "Bảo hiểm sức khỏe",
      "Trợ cấp ăn cơm",
      "Thưởng ca",
      "Thiết bị an toàn được cung cấp",
      "Khuyến khích đội ngũ",
    ],
  },
  "internship-chemical-eng": {
    title: "Thực tập - Kỹ sư Hóa học",
    location: "Nhà máy Đắk Nông",
    salary: "4-6 triệu VND/tháng",
    type: "Thực tập (6-12 tháng)",
    posted: "2023-12-20",
    description:
      "Gia nhập đội R&D của chúng tôi và có được kinh nghiệm thực tế trong phát triển công thức cao su, phát triển sản phẩm và tối ưu hóa quy trình.",
    fullDescription: `Có được kinh nghiệm thực tế trong sản xuất và nghiên cứu cao su:
- Hỗ trợ phát triển công thức cao su và thử nghiệm hỗn hợp
- Tìm hiểu các quy trình sản xuất và phương pháp kiểm soát chất lượng
- Hỗ trợ các dự án phát triển sản phẩm và tối ưu hóa
- Tiến hành thử nghiệm phòng lab và phân tích dữ liệu
- Ghi lại các phát hiện nghiên cứu và kết quả
- Hợp tác với các đội sản xuất và R&D`,
    requirements: [
      "Hiện đang theo học hoặc mới tốt nghiệp Kỹ sư Hóa học hoặc lĩnh vực liên quan",
      "Kết quả học tập tốt và nền tảng kỹ thuật vững chắc",
      "Tâm lý học hỏi và tác phong thực tế",
      "Thành thạo tiếng Anh cơ bản",
      "Có sẵn cho thực tập 6-12 tháng",
    ],
    benefits: [
      "Trợ cấp thực tập hàng tháng 4-6M VND",
      "Đào tạo toàn diện về công việc",
      "Chương trình cố vấn từ các kỹ sư có kinh nghiệm",
      "Giấy chứng chỉ thực tập khi hoàn thành",
      "Có khả năng chuyển sang vị trí toàn thời gian",
    ],
  },
}

export default function VietnameseJobDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const job = jobListings[params.slug as keyof typeof jobListings]

  if (!job) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link href="/vi/recruitment" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Quay lại Các vị trí
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-6 text-lg text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {job.location}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                {job.type}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                {job.salary}
              </div>
            </div>
            <Button size="lg" className="shadow-lg shadow-primary/20" asChild>
              <a href={`mailto:hr@namdatrubber.com?subject=Đơn xin việc - ${job.title}`}>Nộp đơn ngay</a>
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Về vị trí này</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{job.fullDescription}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Yêu cầu chúng tôi</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-8">
                  <h3 className="text-lg font-bold mb-4">Những gì chúng tôi cung cấp</h3>
                  <ul className="space-y-3">
                    {job.benefits.map((benefit, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <span className="text-secondary">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-8" asChild>
                    <a href={`mailto:hr@namdatrubber.com?subject=Đơn xin việc - ${job.title}`}>Nộp đơn ngay</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
