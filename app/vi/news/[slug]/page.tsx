import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamicParams = false;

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

  "chat-luong-svr-3l-vuot-troi": {
    title: "Chất lượng SVR 3L Vượt trội: Tiêu chuẩn Quốc tế",
    content: `
      <h2>Tiêu chuẩn Chất lượng Hàng đầu</h2>
      <p>SVR 3L của Nam Đạt đạt tiêu chuẩn TCVN 3769:2016 với độ tinh khiết 99.5%, đặt sản phẩm ở vị trí hàng đầu trong ngành cao su thiên nhiên. Sản phẩm được các nhà sản xuất lốp xe hàng đầu thế giới tin dùng nhờ tính nhất quán và độ tin cậy cao.</p>
      
      <h2>Quy trình Kiểm soát Chất lượng Nghiêm ngặt</h2>
      <p>Mỗi lô SVR 3L trải qua quy trình kiểm tra đa giai đoạn:</p>
      <ul>
        <li><strong>Kiểm tra Nguyên liệu:</strong> Chỉ sử dụng mủ cao su cao cấp từ các vườn cao su được chứng nhận</li>
        <li><strong>Xử lý Chính xác:</strong> Công nghệ xử lý tiên tiến đảm bảo loại bỏ tạp chất và độ ẩm</li>
        <li><strong>Kiểm tra Cuối cùng:</strong> Mỗi khối cao su được kiểm tra về độ tinh khiết, độ đàn hồi và tính chất cơ học</li>
        <li><strong>Chứng nhận:</strong> Tất cả sản phẩm đều có chứng chỉ chất lượng và có thể truy xuất nguồn gốc</li>
      </ul>
      
      <h2>Ứng dụng Công nghiệp</h2>
      <p>SVR 3L được sử dụng rộng rãi trong:</p>
      <ul>
        <li>Sản xuất lốp xe cao cấp cho ô tô và xe tải</li>
        <li>Chế tạo các sản phẩm y tế đòi hỏi độ tinh khiết cao</li>
        <li>Sản xuất các sản phẩm công nghiệp đòi hỏi tính chất cơ học vượt trội</li>
        <li>Ứng dụng trong ngành hàng không và vũ trụ</li>
      </ul>
      
      <h2>Lợi thế Cạnh tranh</h2>
      <p>Với độ tinh khiết 99.5% và tuân thủ nghiêm ngặt các tiêu chuẩn quốc tế, SVR 3L của Nam Đạt mang lại giá trị vượt trội cho khách hàng. Sản phẩm đảm bảo tính nhất quán giữa các lô, giúp khách hàng dễ dàng tích hợp vào quy trình sản xuất của họ.</p>
      
      <h2>Cam kết Cải tiến Liên tục</h2>
      <p>Nam Đạt không ngừng đầu tư vào nghiên cứu và phát triển để nâng cao chất lượng SVR 3L. Chúng tôi làm việc chặt chẽ với khách hàng để hiểu nhu cầu của họ và phát triển các giải pháp tùy chỉnh đáp ứng các yêu cầu cụ thể.</p>
    `,
    date: "20 Tháng 12, 2024",
    author: "Bộ phận Chất lượng",
    image: "/premium-svr-3l-natural-rubber-blocks-warehouse-sta.jpg",
    category: "Sản phẩm",
  },

  "mo-rong-nha-may-dak-nong": {
    title: "Mở rộng Nhà máy Đắk Nông: Tăng năng suất 30%",
    content: `
      <h2>Dự án Đầu tư Chiến lược</h2>
      <p>Nam Đạt đã khởi động dự án mở rộng nhà máy tại Đắk Nông với tổng vốn đầu tư 50 tỷ đồng. Dự án này đánh dấu một bước tiến quan trọng trong chiến lược phát triển dài hạn của công ty, nhằm đáp ứng nhu cầu ngày càng tăng từ thị trường quốc tế.</p>
      
      <h2>Tăng Công suất Sản xuất</h2>
      <p>Nhà máy mở rộng sẽ tăng công suất sản xuất từ 15.000 tấn lên 20.000 tấn mỗi năm, tương đương mức tăng 30%. Điều này cho phép Nam Đạt đáp ứng tốt hơn nhu cầu của khách hàng hiện tại và mở rộng thị trường mới.</p>
      
      <h2>Hệ thống Tự động hóa Hiện đại</h2>
      <p>Dự án bao gồm việc lắp đặt các hệ thống tự động hóa tiên tiến:</p>
      <ul>
        <li><strong>Hệ thống Xử lý Tự động:</strong> Giảm thời gian xử lý và tăng độ chính xác</li>
        <li><strong>Hệ thống Kiểm soát Chất lượng Tự động:</strong> Đảm bảo chất lượng nhất quán cho mọi sản phẩm</li>
        <li><strong>Hệ thống Quản lý Kho hàng Thông minh:</strong> Tối ưu hóa việc lưu trữ và vận chuyển</li>
        <li><strong>Hệ thống Giám sát IoT:</strong> Theo dõi và tối ưu hóa quy trình sản xuất theo thời gian thực</li>
      </ul>
      
      <h2>Lợi ích Kinh tế và Môi trường</h2>
      <p>Việc mở rộng nhà máy không chỉ tăng năng suất mà còn mang lại nhiều lợi ích:</p>
      <ul>
        <li>Giảm chi phí vận hành nhờ tự động hóa và hiệu quả năng lượng cao hơn</li>
        <li>Giảm tác động môi trường với các hệ thống xử lý nước thải và khí thải tiên tiến</li>
        <li>Tạo thêm 100 việc làm mới cho cộng đồng địa phương</li>
        <li>Thúc đẩy phát triển kinh tế địa phương thông qua chuỗi cung ứng</li>
      </ul>
      
      <h2>Tiến độ Dự án</h2>
      <p>Dự án được chia thành 3 giai đoạn và dự kiến hoàn thành trong 18 tháng. Giai đoạn 1 đã hoàn thành với việc chuẩn bị mặt bằng và xây dựng cơ sở hạ tầng. Giai đoạn 2 đang tiến hành với việc lắp đặt thiết bị, và giai đoạn 3 sẽ là vận hành thử nghiệm và đưa vào sử dụng chính thức.</p>
      
      <h2>Tầm nhìn Tương lai</h2>
      <p>Nhà máy mở rộng tại Đắk Nông là một phần trong kế hoạch dài hạn của Nam Đạt để trở thành nhà sản xuất cao su hàng đầu khu vực. Với công suất tăng lên và công nghệ hiện đại, công ty sẵn sàng đáp ứng nhu cầu ngày càng tăng từ thị trường toàn cầu.</p>
    `,
    date: "10 Tháng 12, 2024",
    author: "Bộ phận Sản xuất",
    image: "/natural-rubber-factory-heritage.jpg",
    category: "Đầu tư",
  },

  "hop-tac-quoc-te-chau-au": {
    title: "Hợp tác Quốc tế: Mở rộng Thị trường Châu Âu",
    content: `
      <h2>Thỏa thuận Chiến lược</h2>
      <p>Nam Đạt đã ký kết các hợp đồng xuất khẩu dài hạn với các đối tác hàng đầu tại Châu Âu, mở ra một chương mới trong chiến lược mở rộng thị trường quốc tế của công ty. Các thỏa thuận này bao gồm cam kết xuất khẩu 5.000 tấn cao su chất lượng cao mỗi năm sang thị trường Châu Âu.</p>
      
      <h2>Tuân thủ Tiêu chuẩn Quốc tế</h2>
      <p>Sản phẩm cao su của Nam Đạt đáp ứng đầy đủ các tiêu chuẩn nghiêm ngặt của Châu Âu:</p>
      <ul>
        <li><strong>REACH Compliance:</strong> Tuân thủ đầy đủ quy định REACH về hóa chất</li>
        <li><strong>ISO Standards:</strong> Đạt các tiêu chuẩn ISO 9001 và ISO 14001</li>
        <li><strong>TCVN 3769:2016:</strong> Tuân thủ tiêu chuẩn Việt Nam được công nhận quốc tế</li>
        <li><strong>Chứng nhận Bền vững:</strong> Đáp ứng các yêu cầu về tính bền vững và trách nhiệm xã hội</li>
      </ul>
      
      <h2>Đối tác Chiến lược</h2>
      <p>Nam Đạt đã thiết lập quan hệ đối tác với các công ty hàng đầu tại:</p>
      <ul>
        <li>Đức: Các nhà sản xuất lốp xe và sản phẩm công nghiệp</li>
        <li>Pháp: Các công ty sản xuất sản phẩm y tế và công nghiệp</li>
        <li>Hà Lan: Các nhà phân phối và nhà sản xuất châu Âu</li>
        <li>Anh: Các công ty công nghiệp và sản xuất</li>
      </ul>
      
      <h2>Lợi ích Kinh doanh</h2>
      <p>Việc mở rộng sang thị trường Châu Âu mang lại nhiều lợi ích:</p>
      <ul>
        <li>Tăng doanh thu xuất khẩu và đa dạng hóa thị trường</li>
        <li>Nâng cao uy tín thương hiệu trên thị trường quốc tế</li>
        <li>Học hỏi các tiêu chuẩn và thực hành tốt nhất từ các đối tác Châu Âu</li>
        <li>Tạo cơ hội phát triển các sản phẩm mới đáp ứng nhu cầu thị trường cao cấp</li>
      </ul>
      
      <h2>Chuỗi Cung ứng Toàn cầu</h2>
      <p>Để đáp ứng nhu cầu từ thị trường Châu Âu, Nam Đạt đã tăng cường chuỗi cung ứng:</p>
      <ul>
        <li>Thiết lập các tuyến vận chuyển trực tiếp từ Việt Nam đến các cảng Châu Âu</li>
        <li>Hợp tác với các công ty logistics hàng đầu để đảm bảo giao hàng đúng hạn</li>
        <li>Thiết lập kho hàng tại các vị trí chiến lược ở Châu Âu</li>
        <li>Triển khai hệ thống quản lý đơn hàng và theo dõi trực tuyến</li>
      </ul>
      
      <h2>Triển vọng Tương lai</h2>
      <p>Với việc thành công mở rộng sang thị trường Châu Âu, Nam Đạt đang xem xét các cơ hội mở rộng thêm sang các thị trường khác như Bắc Mỹ và Châu Á-Thái Bình Dương. Công ty cam kết tiếp tục đầu tư vào chất lượng, tính bền vững và đổi mới để đáp ứng nhu cầu của khách hàng toàn cầu.</p>
    `,
    date: "1 Tháng 12, 2024",
    author: "Bộ phận Kinh doanh",
    image: "/industrial-rubber-plantation-aerial-view.jpg",
    category: "Xuất khẩu",
  },
};

export async function generateStaticParams() {
  return Object.keys(newsArticles).map((slug) => ({
    slug,
  }));
}

export default async function VietnameseArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsArticles[slug];

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <article className="pb-16 sm:pb-20">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <Link 
              href="/vi/news" 
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Quay lại Tin tức
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <header className="pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-muted/50 via-background to-background">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="space-y-6 sm:space-y-8">
              {/* Category Badge */}
              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs sm:text-sm font-bold uppercase tracking-widest rounded-full border border-primary/20">
                  {article.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-balance">
                {article.title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2 border-t border-border">
                <div className="flex items-center gap-2.5 text-sm sm:text-base text-muted-foreground">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <span className="font-medium">{article.date}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm sm:text-base text-muted-foreground">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <User className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <span className="font-medium">{article.author}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl -mt-8 sm:-mt-12 md:-mt-16 mb-12 sm:mb-16 md:mb-20">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-muted border border-border/50">
            <Image 
              src={article.image || "/placeholder.jpg"} 
              alt={article.title} 
              fill 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px" 
              className="object-cover" 
              priority 
              quality={90}
              unoptimized
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="grid lg:grid-cols-[1fr_80px] gap-8 lg:gap-12 items-start">
            {/* Main Content */}
            <div 
              className="prose prose-lg sm:prose-xl max-w-none 
                prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
                prose-h2:text-2xl sm:prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pt-8 prose-h2:border-t prose-h2:border-border prose-h2:first:mt-0 prose-h2:first:pt-0 prose-h2:first:border-0
                prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:text-base sm:prose-p:text-lg prose-p:leading-relaxed prose-p:text-muted-foreground prose-p:mb-6
                prose-strong:text-foreground prose-strong:font-bold
                prose-ul:my-6 prose-ul:space-y-3
                prose-li:text-base sm:prose-li:text-lg prose-li:text-muted-foreground prose-li:leading-relaxed
                prose-li:marker:text-primary
                prose-a:text-primary prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-muted-foreground
                prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8
                dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: article.content }} 
            />

            {/* Sidebar Actions */}
            <aside className="lg:sticky lg:top-24 flex flex-row lg:flex-col gap-3 justify-center lg:justify-start pt-4 lg:pt-0">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-11 w-11 lg:h-12 lg:w-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
                aria-label="Chia sẻ bài viết"
              >
                <Share2 className="h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-11 w-11 lg:h-12 lg:w-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
                aria-label="Đánh dấu bài viết"
              >
                <Bookmark className="h-5 w-5" />
              </Button>
            </aside>
          </div>
        </div>

        {/* Related Articles / CTA Section */}
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl mt-16 sm:mt-20 md:mt-24 pt-12 sm:pt-16 border-t border-border">
          <div className="bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Tìm hiểu thêm về Nam Đạt Rubber</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Khám phá các sản phẩm cao su chất lượng cao và dịch vụ của chúng tôi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="font-bold" asChild>
                <Link href="/vi/products">Xem Sản phẩm</Link>
              </Button>
              <Button size="lg" variant="outline" className="font-bold" asChild>
                <Link href="/vi/contact">Liên hệ</Link>
              </Button>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
