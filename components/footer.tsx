"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Linkedin, Mail, MapPin, Phone, ArrowRight } from "lucide-react"
import { usePathname } from "next/navigation"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()
  const isVi = pathname?.startsWith("/vi")

  const content = isVi
    ? {
        company: "Nhà sản xuất cao su thiên nhiên hàng đầu Việt Nam và nhà xuất khẩu. Phát triển bền vững từ năm 2008.",
        quickLinks: [
          { name: "Trang chủ", href: "/vi" },
          { name: "Giới thiệu", href: "/vi/about" },
          { name: "Sản phẩm", href: "/vi/products" },
          { name: "Nhà máy", href: "/vi/factory" },
          { name: "Tin tức", href: "/vi/news" },
          { name: "Tuyển dụng", href: "/vi/recruitment" },
          { name: "Liên hệ", href: "/vi/contact" },
        ],
        products: [
          { name: "SVR 3L", href: "/vi/products/svr-3l" },
          { name: "SVR 10", href: "/vi/products/svr-10" },
          { name: "SVR 20", href: "/vi/products/svr-20" },
          { name: "CV 50", href: "/vi/products/svr-cv-50" },
          { name: "CV 60", href: "/vi/products/svr-cv-60" },
          { name: "Compound", href: "/vi/products/compound-mixture" },
        ],
        contactTitle: "Liên hệ",
        address: "1/27 Huỳnh Lan Khanh, P2, Q. Tân Bình. TP. Hồ Chí Minh",
        phone: "+84 28 8889 9979",
        email: "contact@namdatrubber.com",
        rights: "© {year} Nam Đạt Rubber. Bảo lưu mọi quyền.",
      }
    : {
        company:
          "Leading Vietnamese manufacturer and exporter of premium natural rubber products. Sustainable growth since 2008.",
        quickLinks: [
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
          { name: "Products", href: "/products" },
          { name: "Our Factory", href: "/factory" },
          { name: "News", href: "/news" },
          { name: "Recruitment", href: "/recruitment" },
          { name: "Contact", href: "/contact" },
        ],
        products: [
          { name: "SVR 3L", href: "/products/svr-3l" },
          { name: "SVR 10", href: "/products/svr-10" },
          { name: "SVR 20", href: "/products/svr-20" },
          { name: "CV 50", href: "/products/svr-cv-50" },
          { name: "CV 60", href: "/products/svr-cv-60" },
          { name: "Compound", href: "/products/compound-mixture" },
        ],
        contactTitle: "Contact",
        address: "1/27 Huynh Lan Khanh, Ward 2, Tan Binh District, Ho Chi Minh City",
        phone: "+84 28 8889 9979",
        email: "contact@namdatrubber.com",
        rights: "© {year} Nam Đạt Rubber. All rights reserved.",
      }

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {/* Company Info */}
          <div className="space-y-5">
            <Link
              href={isVi ? "/vi" : "/"}
              className="inline-flex items-center gap-2 group hover:opacity-80 transition-all"
              aria-label="Nam Đạt Rubber Home"
            >
              <div className="relative h-10 w-10 flex items-center justify-center transition-transform group-hover:scale-110">
                <Image
                  src="/logo.png"
                  alt="Nam Đạt Rubber Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold">Nam Đạt</span>
                <span className="text-xs text-muted-foreground">Natural Rubber</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {content.company}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-lg"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links & Products - Combined in one column */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              {/* Quick Links */}
              <div className="space-y-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  {isVi ? "Liên kết nhanh" : "Quick Links"}
                </h3>
                <nav className="flex flex-col gap-3" aria-label="Footer navigation">
                  {content.quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Products */}
              <div className="space-y-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  {isVi ? "Sản phẩm" : "Our Products"}
                </h3>
                <nav className="flex flex-col gap-3" aria-label="Product links">
                  {content.products.map((product) => (
                    <Link
                      key={product.href}
                      href={product.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="group-hover:translate-x-1 transition-transform">{product.name}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {content.contactTitle}
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(content.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <MapPin className="h-5 w-5 mt-0.5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="leading-relaxed">{content.address}</span>
              </a>
              <a
                href={`tel:${content.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="h-5 w-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{content.phone}</span>
              </a>
              <a
                href={`mailto:${content.email}`}
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <Mail className="h-5 w-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{content.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            {content.rights.replace("{year}", currentYear.toString())}
          </p>
        </div>
      </div>
    </footer>
  )
}
