"use client"

import Link from "next/link"
import { Facebook, Linkedin, Mail, MapPin, Phone, Leaf } from "lucide-react"
import { usePathname } from "next/navigation"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()
  const isVi = pathname?.startsWith("/vi")

  const content = isVi
    ? {
        company: "Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam và nhà xuất khẩu. Phát triển bền vững từ năm 2008.",
        quickLinks: [
          { name: "Giới thiệu", href: "/vi/about" },
          { name: "Sản phẩm", href: "/vi/products" },
          { name: "Nhà máy", href: "/vi/factory" },
          { name: "Liên hệ", href: "/vi/contact" },
        ],
        products: [
          { name: "SVR 3L", href: "/vi/products/cao-su-svr-3l" },
          { name: "SVR 10", href: "/vi/products/cao-su-svr-10" },
          { name: "SVR 20", href: "/vi/products/cao-su-svr-20" },
          { name: "CV 50/60", href: "/vi/products/cao-su-cv-50" },
        ],
        contactTitle: "Liên hệ",
        address: "1/27 Huỳnh Lan Khanh, P2, Q. Tân Bình. TP. Hồ Chí Minh",
        phone: "+84 28 8889 9979",
        email: "info@namdatrubber.com",
        privacy: "Chính sách Bảo mật",
        terms: "Điều khoản Dịch vụ",
        rights: "© {year} Nam Đạt Rubber. Bảo lưu mọi quyền.",
      }
    : {
        company:
          "Leading Vietnamese manufacturer and exporter of premium natural rubber products. Sustainable growth since 2008.",
        quickLinks: [
          { name: "About Us", href: "/about" },
          { name: "Products", href: "/products" },
          { name: "Our Factory", href: "/factory" },
          { name: "Contact", href: "/contact" },
        ],
        products: [
          { name: "SVR 3L", href: "/products/svr-3l" },
          { name: "SVR 10", href: "/products/svr-10" },
          { name: "SVR 20", href: "/products/svr-20" },
          { name: "CV 50/60", href: "/products/svr-cv-50" },
        ],
        contactTitle: "Contact",
        address: "1/27 Huynh Lan Khanh, Ward 2, Tan Binh District, Ho Chi Minh City",
        phone: "+84 28 8889 9979",
        email: "contact@namdatrubber.com",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        rights: "© {year} Nam Đạt Rubber. All rights reserved.",
      }

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <Link
              href={isVi ? "/vi" : "/"}
              className="inline-flex items-center gap-2 group hover:opacity-80 transition-opacity"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                <Leaf className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold">Nam Đạt</span>
                <span className="text-xs text-muted-foreground">Natural Rubber</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">{content.company}</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">{isVi ? "Liên kết nhanh" : "Quick Links"}</h3>
            <nav className="flex flex-col gap-2">
              {content.quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">{isVi ? "Sản phẩm" : "Our Products"}</h3>
            <nav className="flex flex-col gap-2">
              {content.products.map((product) => (
                <Link
                  key={product.href}
                  href={product.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {product.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">{content.contactTitle}</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{content.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{content.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{content.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{content.rights.replace("{year}", currentYear.toString())}</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {content.privacy}
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {content.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
