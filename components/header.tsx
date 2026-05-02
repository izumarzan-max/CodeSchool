"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu, X, Code2, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { loadProfile, trackVisit } from "@/lib/db"

const navLinks = [
  { href: "#home", label: "Басты бет", highlight: false },
  { href: "#about", label: "Біз жайлы", highlight: true },
  { href: "#courses", label: "Курстар", highlight: true },
  { href: "#contact", label: "Байланыс", highlight: false },
]

interface UserProfile {
  firstName: string
  lastName: string
}

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    trackVisit()
    const loadUser = async () => {
      const profile = await loadProfile()
      setUserProfile(profile ? { firstName: profile.firstName, lastName: profile.lastName } : null)
    }

    loadUser()
    window.addEventListener("storage", loadUser)
    window.addEventListener("userProfileChanged", loadUser)
    return () => {
      window.removeEventListener("storage", loadUser)
      window.removeEventListener("userProfileChanged", loadUser)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#F2E1D0]/95 dark:bg-[#2D2D23]/95 backdrop-blur supports-[backdrop-filter]:bg-[#F2E1D0]/80 dark:supports-[backdrop-filter]:bg-[#2D2D23]/80">
      <div className="container flex h-18 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#854627] shadow-md">
            <Code2 className="h-5 w-5 text-[#F2E1D0]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#2D2D23] dark:text-[#F2E1D0]">CodeSchool</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-xl",
                link.highlight 
                  ? "text-[#F2E1D0] bg-[#854627] hover:bg-[#6B3720] shadow-md" 
                  : "text-[#5C5C4F] dark:text-[#B8A99A] hover:text-[#854627] dark:hover:text-[#B28753] hover:bg-[#D4C7B4]/50 dark:hover:bg-[#4A4A3E]/50"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="h-10 w-10 rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E] hover:bg-[#D4C7B4] dark:hover:bg-[#4A4A3E]"
          >
            <Sun className="h-4 w-4 text-[#B28753] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 text-[#B28753] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Түнгі режим</span>
          </Button>

          {userProfile ? (
            <Link href="/profile" className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#854627]/10 hover:bg-[#854627]/20 transition-all duration-300">
              <Avatar className="h-8 w-8 border-2 border-[#854627]/30">
                <AvatarFallback className="bg-[#854627] text-xs font-semibold text-[#F2E1D0]">
                  {userProfile.firstName[0]}{userProfile.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold text-[#2D2D23] dark:text-[#F2E1D0]">{userProfile.firstName}</span>
            </Link>
          ) : (
            <>
              <Button variant="outline" asChild className="hidden md:inline-flex border-2 border-[#D4C7B4] dark:border-[#4A4A3E] text-[#2D2D23] dark:text-[#F2E1D0] hover:bg-[#D4C7B4]/50 dark:hover:bg-[#4A4A3E]/50 rounded-xl">
                <Link href="/login">Кіру</Link>
              </Button>
              <Button asChild className="hidden md:inline-flex bg-[#B28753] hover:bg-[#9A7346] text-[#2D2D23] font-semibold rounded-xl shadow-md">
                <Link href="/register">Тіркелу</Link>
              </Button>
            </>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-10 w-10 rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-[#854627]" /> : <Menu className="h-5 w-5 text-[#854627]" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          mobileMenuOpen ? "max-h-80" : "max-h-0"
        )}
      >
        <nav className="flex flex-col border-t-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#F2E1D0] dark:bg-[#2D2D23] px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "py-3 text-sm font-medium transition-colors rounded-lg px-3",
                link.highlight 
                  ? "text-[#854627] font-bold bg-[#854627]/10" 
                  : "text-[#5C5C4F] dark:text-[#B8A99A] hover:text-[#854627]"
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex gap-3">
            {userProfile ? (
              <Button asChild className="flex-1 bg-[#854627] hover:bg-[#6B3720] text-[#F2E1D0] font-semibold rounded-xl">
                <Link href="/profile">
                  <User className="mr-2 h-4 w-4" />
                  Профиль
                </Link>
              </Button>
            ) : (
              <>
                <Button variant="outline" asChild className="flex-1 border-2 border-[#D4C7B4] dark:border-[#4A4A3E] rounded-xl">
                  <Link href="/login">Кіру</Link>
                </Button>
                <Button asChild className="flex-1 bg-[#B28753] hover:bg-[#9A7346] text-[#2D2D23] font-semibold rounded-xl">
                  <Link href="/register">Тіркелу</Link>
                </Button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
