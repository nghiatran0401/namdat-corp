import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react"
import { notFound } from "next/navigation"

const newsArticles: Record<string, any> = {
  "nhin-nhan-thi-truong-cao-su-2025": {
    title: "Nhìn nhận Thị trường Cao su Thiên nhiên 2025: Động lực tăng trưởng và Cơ hội",
    content: `
      <h2>Tăng trưởng Thị trường Toàn cầu</h2>
      <p>Thị trường cao su thiên nhiên toàn cầu được dự báo sẽ đạt 15 triệu tấn hàng năm vào năm 2025, được thúc đẩy bởi nhu cầu gia tăng từ ngành ô tô, sản xuất công nghiệp và lĩnh vực y tế. Đông Nam Á, đặc biệt là Việt Nam, Thái Lan và Indonesia, chiếm ưu thế sản xuất cao su, chiếm trên 60% nguồn cung toàn cầu.</p>
      
      <h2>Vị trí Chiến lược của Việt Nam</h2>
      <p>Việt Nam đã nổi lên như một người chơi chính trong ngành công nghiệp cao su thiên nhiên, chiếm khoảng 8% thị phần toàn cầu. Với các cơ sở chế biến hiện đại và cam kết về các hoạt động khai thác bền vững, các nhà sản xuất Việt Nam như Nam Đạt đã sẵn sàng để đáp ứng nhu cầu quốc tế đối với các loại SVR chất lượng cao.</p>
      
      <h2>Động lực Thị trường</h2>
      <p><strong>Tăng trưởng Ngành ô tô:</strong> Sản xuất xe điện đòi hỏi hỗn hợp cao su hiệu suất cao với độ bền và độ đàn hồi vượt trội. Các loại SVR 3L, SVR 10 và SVR 20 được ưu tiên ngày càng tăng cho sản xuất lốp.</p>
      
      <p><strong>Ứng dụng Công nghiệp:</strong> Các ứng dụng kỹ thuật trong máy móc, kín, niêm phong và dây chuyền truyền tải tiếp tục thúc đẩy nhu cầu đối với các loại cao su đặc biệt. Cao su hỗn hợp và các loại CV cung cấp khả năng chống lão hóa và ổn định nhiệt độ vượt trội.</p>
      
      <p><strong>Mở rộng Y tế:</strong> Sản xuất găng tay y tế vẫn là động lực tăng trưởng quan trọng, với latex cao su thiên nhiên chất lượng cao được yêu cầu cao trên toàn cầu.</p>
      
      <h2>Động thái Giá cả và Chuỗi cung ứng</h2>
      <p>Phân tích thị trường gần đây cho thấy giá cao su thiên nhiên ổn định ở các mức cạnh tranh. Các chuỗi cung ứng đa dạng và mạng lưới logistics được cải thiện đã giảm biến động, làm cho các hợp đồng dài hạn hấp dẫn hơn đối với các nhà sản xuất trên toàn thế giới. Sản lượng hàng năm 15.000 tấn của Nam Đạt đặt công ty ở vị trí để tận dụng nhu cầu ổn định này.</p>
      
      <h2>Tính Bền vững như Lợi thế Cạnh tranh</h2>
      <p>Các nhà mua quốc tế ngày càng ưu tiên nguồn cung bền vững. Các nhà sản xuất Việt Nam đầu tư vào công nghệ xử lý thân thiện với môi trường, hệ thống xử lý nước thải và các hoạt động thương mại công bằng giành được lợi thế cạnh tranh. Cam kết của Nam Đạt đối với bảo vệ môi trường và tuân thủ TCVN 3769:2016 đáp ứng các yêu cầu nghiêm ngặt này.</p>
    `,
    date: "15 Tháng 1, 2025",
    author: "Đội phân tích thị trường",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "Phân tích thị trường",
  },

  "tien-bo-cong-nghe-xu-ly-cao-su-ben-vung": {
    title: "Tiến bộ Công nghệ Xử lý Cao su Bền vững",
    content: `
      <h2>Đổi mới Môi trường tại Nam Đạt</h2>
      <p>Nam Đạt Rubber đã triển khai các hệ thống xử lý nước thải tiên tiến giảm tác động môi trường 45% so với các phương pháp xử lý truyền thống. Những đổi mới này bao gồm lọc nước tiên tiến, xử lý sinh học và các giao thức không xả thải vượt quá các tiêu chuẩn môi trường quốc tế.</p>
      
      <h2>Kỹ thuật Xử lý Nâng cao</h2>
      <p>Xử lý cao su hiện đại kết hợp máy móc chính xác để tối ưu hóa năng suất trong khi duy trì chất lượng vượt trội. Các loại SVR (Cao su Tiêu chuẩn Việt Nam) của chúng tôi trải qua tinh chế đa giai đoạn kỹ lưỡng đảm bảo chất lượng nhất quán trên tất cả các lô sản xuất. Tuân thủ tiêu chuẩn TCVN 3769:2016 đảm bảo chấp thuận thị trường quốc tế.</p>
      
      <h2>Đột phá Nghiên cứu & Phát triển</h2>
      <p>Đầu tư liên tục vào R&D đã mang lại những cải thiện trong:</p>
      <ul>
        <li><strong>Tính nhất quán Loại SVR:</strong> Xử lý nâng cao sản xuất SVR 3L, SVR 10 và SVR 20 có lỗi tối thiểu và tính chất cơ học vượt trội</li>
        <li><strong>Hỗn hợp Đặc biệt:</strong> Các hỗn hợp cao su tùy chỉnh cho các ứng dụng công nghiệp cụ thể đạt mức độ tinh khiết 99,2%</li>
        <li><strong>Latex Cấp Y tế:</strong> Sản xuất latex cấp dược phẩm cho găng tay y tế và các ứng dụng chăm sóc sức khỏe</li>
      </ul>
      
      <h2>Lợi ích Hiệu quả Năng lượng</h2>
      <p>Triển khai các hệ thống nhà máy thông minh đã giảm tiêu thụ năng lượng 30%. Giám sát theo thời gian thực, kiểm soát chất lượng tự động và bảo trì dự phòng kéo dài tuổi thọ thiết bị đồng thời giảm thiểu lãng phí.</p>
      
      <h2>Công nghệ Tương lai</h2>
      <p>Nam Đạt tiếp tục khám phá các công nghệ mới nổi bao gồm các hệ thống giám sát hỗ trợ IoT, đảm bảo chất lượng được hỗ trợ bởi AI và tính minh bạch chuỗi cung ứng dựa trên blockchain. Những khoản đầu tư này đặt các nhà sản xuất cao su Việt Nam ở vị trí hàng đầu của đổi mới công nghiệp.</p>
    `,
    date: "8 Tháng 1, 2025",
    author: "Bộ phận Công nghệ",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "Bền vững",
  },

  "xay-dung-chuoi-cung-ung-toan-cau": {
    title: "Xây dựng Chuỗi Cung ứng Toàn cầu Kiên cường",
    content: `
      <h2>Chuyển đổi Chuỗi cung ứng</h2>
      <p>Ngành cao su đã trải qua sự chuyển đổi đáng kể sau những thách thức logistik toàn cầu gần đây. Các nhà xuất khẩu Việt Nam, bao gồm Nam Đạt, đã tăng cường mạng lưới phân phối trải dài 30+ quốc gia trên Bắc Mỹ, Châu Âu, Châu Á-Thái Bình Dương và các thị trường mới nổi.</p>
      
      <h2>Chiến lược Đa dạng hóa</h2>
      <p>Đa dạng hóa thông minh giảm sự phụ thuộc vào các thị trường hoặc kênh logistik duy nhất. Chiến lược xuất khẩu của Nam Đạt bao gồm:</p>
      <ul>
        <li>Nhiều tuyến vận chuyển và khuôn khổ đối tác vận tải</li>
        <li>Các vị trí kho hàng chiến lược trên các thị trường chính</li>
        <li>Quan hệ đối tác với các nhà cung cấp logistik trên các khu vực khác nhau</li>
        <li>Các hệ thống quản lý kho hàng tối ưu hóa thời gian giao hàng</li>
      </ul>
      
      <h2>Mở rộng Sản lượng</h2>
      <p>Các nhà sản xuất cao su Việt Nam đã mở rộng đáng kể công suất sản xuất. Cơ sở 8 hectare của Nam Đạt ở tỉnh Đắk Nông xử lý 15.000 tấn hàng năm, đặt công ty ở vị trí đáp ứng nhu cầu quốc tế ngày càng tăng mà không gián đoạn cung ứng.</p>
      
      <h2>Tính Nhất quán Chất lượng Liên quốc gia</h2>
      <p>Tuân thủ các tiêu chuẩn quốc tế đảm bảo chất lượng sản phẩm nhất quán bất kể đích đến. Chứng chỉ TCVN 3769:2016 và các giao thức ISO duy trì sự tự tin của người mua đối với các lô xuất khẩu cao su Việt Nam, tăng cường vị trí thị trường so với các đối thủ cạnh tranh.</p>
      
      <h2>Quan hệ Đối tác Dài hạn</h2>
      <p>Xây dựng các mối quan hệ lâu dài với các đối tác toàn cầu tạo ra sự ổn định lẫn nhau. Các công ty chọn các nhà cung cấp Việt Nam như Nam Đạt được hưởng lợi từ 10+ năm kinh nghiệm ngành, độ tin cậy được chứng minh và cam kết cải tiến liên tục.</p>
      
      <h2>Triển vọng Tương lai</h2>
      <p>Khi nhu cầu cao su thiên nhiên toàn cầu tiếp tục tăng, các chuỗi cung ứng kiên cường trở thành lợi thế cạnh tranh. Các nhà sản xuất Việt Nam đầu tư vào cơ sở hạ tầng, công nghệ và tính bền vững sẽ chiếm lĩnh thị phần tăng lên trong những năm tới.</p>
    `,
    date: "28 Tháng 12, 2024",
    author: "Bộ phận Xuất khẩu",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "Logistics",
  },
}

export async function generateStaticParams() {
  return Object.keys(newsArticles).map((slug) => ({
    slug,
  }))
}

export default function VietnameseArticlePage({ params }: { params: { slug: string } }) {
  const article = newsArticles[params.slug]

  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen pb-20">
      <article>
        {/* Article Header */}
        <header className="pt-12 pb-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link
              href="/vi/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary mb-8 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại Tin tức
            </Link>
            <div className="space-y-6">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full">
                {article.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-balance">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-8 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="font-medium">{article.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{article.author}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 max-w-5xl -mt-10">
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 max-w-4xl mt-16">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
            <div
              className="prose prose-lg max-w-none prose-primary dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <aside className="lg:sticky lg:top-32 flex lg:flex-col gap-4">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-transparent">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-transparent">
                <Bookmark className="h-5 w-5" />
              </Button>
            </aside>
          </div>
        </div>
      </article>
    </main>
  )
}
