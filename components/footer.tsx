"use client"

import Link from "next/link"
import { Code2, Facebook, Instagram, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1XSUu7SKCK/?mibextid=wwXIfr",
    icon: Facebook,
    color: "hover:bg-blue-600",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/7783244107",
    icon: MessageCircle,
    color: "hover:bg-green-500",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/oskenbay_ii?igsh=bmZmcGRodG10a3Jw&utm_source=qr",
    icon: Instagram,
    color: "hover:bg-pink-500",
  },
]

const footerLinks = [
  { label: "Басты бет", href: "#home" },
  { label: "Біз жайлы", href: "#about" },
  { label: "Курстар", href: "#courses" },
  { label: "Байланыс", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="border-t-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#2D2D23]">
      <div className="container px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B28753]">
                <Code2 className="h-6 w-6 text-[#2D2D23]" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#F2E1D0]">CodeSchool</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#B8A99A]">
              IT әлеміне жолдама алыңыз. Python, C++ және C# тілдерін кәсіби деңгейде меңгеріңіз.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-semibold text-[#F2E1D0]">Сілтемелер</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#B8A99A] transition-colors hover:text-[#B28753]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-semibold text-[#F2E1D0]">Әлеуметтік желілер</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="outline"
                  size="icon"
                  asChild
                  className="border-2 border-[#4A4A3E] bg-[#3A3A2E] text-[#B8A99A] hover:bg-[#B28753] hover:border-[#B28753] hover:text-[#2D2D23] transition-all duration-300"
                >
                  <Link href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-4 w-4" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#4A4A3E] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-[#B8A99A]">
              <strong className="text-[#B28753]">Жасаушылар:</strong> Серікбай Ақбота & Өскенбай Інжумаржан
            </p>
            <p className="text-sm text-[#B8A99A]">
              © 2026 CodeSchool. Барлық құқықтар қорғалған.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
