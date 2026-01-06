"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Globe, Menu, Phone, ChevronDown, Leaf } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { usePathname } from "next/navigation"

export function Navigation() {
  const pathname = usePathname()
  const isVi = pathname.startsWith("/vi")

  const navLinks = isVi
    ? [
        { name: "Trang chủ", href: "/vi" },
        { name: "Giới thiệu", href: "/vi/about" },
        { name: "Sản phẩm", href: "/vi/products" },
        { name: "Nhà máy", href: "/vi/factory" },
        { name: "Liên hệ", href: "/vi/contact" },
      ]
    : [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Products", href: "/products" },
        { name: "Factory", href: "/factory" },
        { name: "Contact", href: "/contact" },
      ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href={isVi ? "/vi" : "/"} className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold transition-all group-hover:shadow-lg group-hover:shadow-primary/30">
            <Leaf className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-foreground uppercase">Nam Đạt</span>
            <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Rubber</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-foreground/70 hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
            <Phone className="h-4 w-4 text-primary" />
            <a href="tel:+842888899979">+84 28 8889 9979</a>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-9 gap-1.5 px-2 font-semibold text-xs">
                <Globe className="h-4 w-4" />
                <span className="uppercase">{isVi ? "VI" : "EN"}</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={pathname.replace(/^\/vi/, "") || "/"}>English</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/vi${pathname.startsWith("/vi") ? pathname.substring(3) : pathname}`}>Tiếng Việt</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="hidden sm:flex font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
            {isVi ? "Báo giá" : "Get Quote"}
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
