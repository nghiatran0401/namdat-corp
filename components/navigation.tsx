"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Globe, Menu, X, Phone, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"

export function Navigation() {
  const pathname = usePathname()
  const isVi = pathname.startsWith("/vi")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = isVi
    ? [
        { name: "Trang chủ", href: "/vi" },
        { name: "Giới thiệu", href: "/vi/about" },
        { name: "Sản phẩm", href: "/vi/products" },
        { name: "Nhà máy", href: "/vi/factory" },
        { name: "Tin tức", href: "/vi/news" },
        { name: "Tuyển dụng", href: "/vi/recruitment" },
        { name: "Liên hệ", href: "/vi/contact" },
      ]
    : [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Products", href: "/products" },
        { name: "Factory", href: "/factory" },
        { name: "News", href: "/news" },
        { name: "Recruitment", href: "/recruitment" },
        { name: "Contact", href: "/contact" },
      ]

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [mobileMenuOpen])

  const isActive = (href: string) => {
    if (href === (isVi ? "/vi" : "/")) {
      return pathname === href || pathname === (isVi ? "/vi" : "/")
    }
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8">
        <Link 
          href={isVi ? "/vi" : "/"} 
          className="flex items-center gap-3 group transition-transform hover:scale-105"
          aria-label="Nam Đạt Rubber Home"
        >
          <div className="relative h-10 w-10 flex items-center justify-center transition-all group-hover:scale-110">
            <Image
              src="/logo.png"
              alt="Nam Đạt Rubber Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-foreground uppercase">Nam Đạt</span>
            <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Rubber</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  active
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-primary hover:bg-muted/50"
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Phone - Desktop Only */}
          <div className="hidden xl:flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
            <Phone className="h-4 w-4 text-primary" />
            <a href="tel:+842888899979" className="hover:text-primary transition-colors">+84 28 8889 9979</a>
          </div>

          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-9 gap-1.5 px-3 font-semibold text-xs hover:bg-muted">
                <Globe className="h-4 w-4" />
                <span className="uppercase hidden sm:inline">{isVi ? "VI" : "EN"}</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[140px]">
              <DropdownMenuItem asChild>
                <Link href={pathname.replace(/^\/vi/, "") || "/"} className="cursor-pointer">
                  English
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link 
                  href={`/vi${pathname.startsWith("/vi") ? pathname.substring(3) : pathname}`}
                  className="cursor-pointer"
                >
                  Tiếng Việt
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* CTA Button - Desktop */}
          <Button 
            className="hidden md:flex font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
            asChild
          >
            <Link href={isVi ? "/vi/contact" : "/contact"}>
              {isVi ? "Báo giá" : "Get Quote"}
            </Link>
          </Button>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden h-10 w-10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          
          {/* Mobile Menu Panel */}
          <nav 
            className="fixed top-20 left-0 right-0 z-50 bg-background border-b border-border lg:hidden animate-in slide-in-from-top-2 duration-200"
            aria-label="Mobile navigation"
          >
            <div className="container mx-auto px-4 py-6 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-3 text-base font-semibold rounded-lg transition-all ${
                      active
                        ? "text-primary bg-primary/10 border-l-4 border-primary"
                        : "text-foreground/70 hover:text-primary hover:bg-muted/50"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              })}
              
              {/* Mobile CTA */}
              <div className="pt-4 mt-4 border-t border-border">
                <Button 
                  className="w-full font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                  asChild
                >
                  <Link href={isVi ? "/vi/contact" : "/contact"} onClick={() => setMobileMenuOpen(false)}>
                    {isVi ? "Báo giá" : "Get Quote"}
                  </Link>
                </Button>
              </div>

              {/* Mobile Phone */}
              <div className="pt-4 mt-4 border-t border-border">
                <a 
                  href="tel:+842888899979"
                  className="flex items-center gap-3 px-4 py-3 text-base font-semibold text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-5 w-5 text-primary" />
                  +84 28 8889 9979
                </a>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  )
}
