import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, User, MessageSquare, Building2, Factory, Globe } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Liên hệ chúng tôi - Nam Đạt Rubber | Bán hàng & Thắc mắc",
  description:
    "Kết nối với đội ngũ bán hàng Nam Đạt Rubber. Trụ sở chính tại TP. Hồ Chí Minh và Nhà máy tại Đắk Nông. Yêu cầu báo giá cao su.",
}

export default function VietnameseContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary mb-4">Liên Hệ</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Đội ngũ bán hàng toàn cầu của chúng tôi sẵn sàng hỗ trợ các thắc mắc kỹ thuật và đơn hàng số lượng lớn.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Gửi tin nhắn</h2>
                <p className="text-muted-foreground">
                  Điền vào biểu mẫu dưới đây và một chuyên gia của chúng tôi sẽ liên lạc với bạn trong vòng 24 giờ làm
                  việc.
                </p>
              </div>

              <Card className="border-2">
                <CardContent className="p-8">
                  <form className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">Tên</Label>
                        <Input id="first-name" placeholder="Nhập tên của bạn" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Họ</Label>
                        <Input id="last-name" placeholder="Nhập họ của bạn" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Địa chỉ Email</Label>
                      <Input id="email" type="email" placeholder="email@company.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Loại Thắc mắc</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn loại thắc mắc" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quote">Yêu cầu báo giá</SelectItem>
                          <SelectItem value="technical">Thông số Kỹ thuật</SelectItem>
                          <SelectItem value="shipping">Vận chuyển & Logistics</SelectItem>
                          <SelectItem value="partnership">Hợp tác Toàn cầu</SelectItem>
                          <SelectItem value="other">Khác</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Nội dung Tin nhắn</Label>
                      <Textarea
                        id="message"
                        placeholder="Chúng tôi có thể giúp gì?"
                        className="min-h-[150px]"
                        required
                      />
                    </div>
                    <Button size="lg" className="w-full font-bold">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Gửi Yêu cầu
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Địa chỉ & Liên hệ</h2>
                <p className="text-muted-foreground">Liên lạc với chúng tôi qua văn phòng hoặc địa điểm nhà máy.</p>
              </div>

              <div className="space-y-6">
                {/* Office Info */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg">Văn phòng Chính</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          1/27 Huỳnh Lan Khanh, Phường 2, Quận Tân Bình, TP. Hồ Chí Minh, Việt Nam
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">(+84) 28 8889 9979</p>
                      </div>
                      <div className="flex gap-3">
                        <User className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Người liên hệ: <span className="font-semibold text-foreground">Ms. Jenny Phuong</span>
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">info@namdatrubber.com</p>
                      </div>
                      <div className="flex gap-3 pt-2">
                        <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">Di động: +84 369 601 816</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Factory Info */}
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Factory className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-bold text-lg">Nhà máy Đắk Nông</h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Thôn 1, Phường Cư Knia, Huyện Cư Jút, Tỉnh Đắk Nông, Việt Nam
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <User className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">
                          Diện tích: <span className="font-semibold text-foreground">8 hectares</span>
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Phone className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">sale@namdatrubber.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold">Sự Hiện diện Toàn cầu</h2>
          <div className="relative aspect-[21/9] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden bg-primary/10 flex items-center justify-center">
            <Globe className="h-32 w-32 text-primary/20 animate-pulse" />
            <p className="absolute text-primary/60 font-bold text-xl">Xuất khẩu đến 30+ quốc gia trên thế giới</p>
          </div>
        </div>
      </section>
    </main>
  )
}
