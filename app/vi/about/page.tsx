import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, MapPin, Mail, Building2, Factory, Award, Users } from "lucide-react"

export default function VietnameseAboutPage() {
  return (
    <main className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance uppercase">Về Nam Đạt</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Dẫn đầu ngành cao su thiên nhiên với sự bền vững và xuất sắc từ năm 2011.
          </p>
        </div>
      </section>

      <section className="py-20 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Giới thiệu</h2>
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">CÔNG TY TNHH SẢN XUẤT THƯƠNG MẠI DỊCH VỤ NAM ĐẠT</strong> là công ty
              hàng đầu trong lĩnh vực sản xuất cao su thiên nhiên.
            </p>
            <p className="leading-relaxed">
              Công ty chúng tôi được thành lập vào năm 2011, là một trong những đơn vị dẫn đầu về thương mại trong ngành
              cao su Việt Nam. Nhận thấy nhu cầu ngày càng tăng của thị trường trong nước và xuất khẩu, chúng tôi đã xây
              dựng nhà máy riêng tại tỉnh Đắk Nông. Mục tiêu của chúng tôi là sản xuất cao su thiên nhiên để mở rộng
              năng lực nhằm đáp ứng các yêu cầu lớn hơn.
            </p>
            <p className="leading-relaxed font-medium text-foreground">
              Chúng tôi luôn tận tâm thực hiện các tiêu chuẩn văn hóa của Công ty Nam Đạt dựa trên 4 giá trị cốt lõi: Uy
              tín, Chất lượng, An toàn và Môi trường.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Văn phòng chính</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Năm thành lập:</dt>
                    <dd className="text-muted-foreground">2011</dd>
                  </div>
                  <div className="pt-4 border-t">
                    <dt className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Địa chỉ:
                    </dt>
                    <dd className="text-muted-foreground">1/27 Huỳnh Lan Khanh, P2, Q. Tân Bình. TP. Hồ Chí Minh</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Điện thoại:</dt>
                    <dd className="text-muted-foreground">(+84) 28 8889 9979</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email:
                    </dt>
                    <dd className="text-muted-foreground">info@namdatrubber.com</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/30 bg-primary/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Factory className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Nhà máy của chúng tôi</h3>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Vị trí:</dt>
                    <dd className="text-muted-foreground">
                      Thôn 1, Phường Cư Knia, Huyện Cư Jút, Tỉnh Đắk Nông, Việt Nam
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Tổng diện tích:</dt>
                    <dd className="text-muted-foreground">8 ha</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground mb-1">Tổng công suất:</dt>
                    <dd className="text-muted-foreground font-bold text-primary text-base">15.000 tấn/năm</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 border-b">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Tầm nhìn & Sứ mệnh</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Sứ mệnh</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Sứ mệnh của chúng tôi là tạo ra các sản phẩm với tính bền vững và giá trị thương mại cao nhất, mang
                  lại giá trị bền vững cho tất cả đối tác.
                </p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="#">
                    <Download className="h-4 w-4 mr-2" />
                    Tải Hồ sơ năng lực
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">Tầm nhìn</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Trở thành một trong những nhà cung cấp nguyên liệu cao su thiên nhiên hàng đầu tại khu vực Châu Á và
                  trên thế giới.
                </p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="#">
                    <Download className="h-4 w-4 mr-2" />
                    Tải Danh mục sản phẩm
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
