"use client"

import { ArrowRight, Sparkles, Code, Zap, Terminal, Braces, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[700px] overflow-hidden lg:min-h-[850px]">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[#2D2D23]">
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-[#854627]/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-[#B28753]/25 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#7B7458]/15 blur-3xl" />
        
        {/* Floating code icons */}
        <div className="absolute top-32 left-[15%] animate-float opacity-20">
          <Terminal className="h-12 w-12 text-[#B28753]" />
        </div>
        <div className="absolute top-48 right-[20%] animate-float opacity-20" style={{ animationDelay: '1s' }}>
          <Braces className="h-10 w-10 text-[#D4C7B4]" />
        </div>
        <div className="absolute bottom-40 left-[25%] animate-float opacity-20" style={{ animationDelay: '2s' }}>
          <Database className="h-8 w-8 text-[#B28753]" />
        </div>
        <div className="absolute bottom-32 right-[15%] animate-float opacity-20" style={{ animationDelay: '0.5s' }}>
          <Code className="h-14 w-14 text-[#D4C7B4]" />
        </div>
      </div>

      <div className="container relative flex min-h-[700px] items-center justify-center px-4 py-24 md:px-8 md:py-32 lg:min-h-[850px] lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-[#B28753]/20 px-6 py-3 backdrop-blur-sm border border-[#B28753]/40 shadow-lg shadow-[#B28753]/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B28753] opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B28753]"></span>
            </span>
            <span className="text-sm font-semibold text-[#F2E1D0] tracking-wide">Қазақстанда бірінші IT платформасы</span>
          </div>

          {/* Main heading */}
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-[#F2E1D0] md:text-6xl lg:text-7xl xl:text-8xl">
            Болашақты
            <span className="block mt-2 bg-gradient-to-r from-[#B28753] via-[#D4A86C] to-[#B28753] bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '3s' }}>
              бізбен кодта
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-[#D4C7B4] md:text-xl leading-relaxed">
            Python, C++ және C# тілдерін нөлден бастап кәсіби деңгейге дейін меңгеріңіз. 
            <span className="text-[#B28753] font-semibold"> 75+ практикалық тапсырмалар</span> мен нақты жобалар.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              asChild 
              className="gap-2 rounded-full bg-[#B28753] px-8 py-6 text-lg font-semibold text-[#2D2D23] hover:bg-[#C99A64] shadow-lg hover:shadow-xl hover:shadow-[#B28753]/30 transition-all duration-300 hover:-translate-y-1"
            >
              <Link href="#courses">
                Курстарды көру
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              asChild 
              className="gap-2 rounded-full border-2 border-[#7B7458] bg-[#7B7458]/10 px-8 py-6 text-lg font-semibold text-[#F2E1D0] hover:bg-[#7B7458]/30 backdrop-blur-sm transition-all duration-300"
            >
              <Link href="#about">
                Біз жайлы
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="group flex items-center gap-3 bg-[#3A3A2E]/50 backdrop-blur-sm rounded-2xl px-5 py-4 border border-[#4A4A3E] hover:border-[#B28753]/50 transition-all duration-300 hover:scale-105">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#854627] shadow-lg shadow-[#854627]/30 group-hover:shadow-[#854627]/50 transition-all">
                <Code className="h-7 w-7 text-[#F2E1D0]" />
              </div>
              <div className="text-left">
                <p className="text-3xl font-bold text-[#F2E1D0]">75+</p>
                <p className="text-sm text-[#D4C7B4]">Тапсырмалар</p>
              </div>
            </div>
            <div className="group flex items-center gap-3 bg-[#3A3A2E]/50 backdrop-blur-sm rounded-2xl px-5 py-4 border border-[#4A4A3E] hover:border-[#B28753]/50 transition-all duration-300 hover:scale-105">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#B28753] shadow-lg shadow-[#B28753]/30 group-hover:shadow-[#B28753]/50 transition-all">
                <Zap className="h-7 w-7 text-[#2D2D23]" />
              </div>
              <div className="text-left">
                <p className="text-3xl font-bold text-[#F2E1D0]">3</p>
                <p className="text-sm text-[#D4C7B4]">Бағдарлама тілі</p>
              </div>
            </div>
            <div className="group flex items-center gap-3 bg-[#3A3A2E]/50 backdrop-blur-sm rounded-2xl px-5 py-4 border border-[#4A4A3E] hover:border-[#B28753]/50 transition-all duration-300 hover:scale-105">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#7B7458] shadow-lg shadow-[#7B7458]/30 group-hover:shadow-[#7B7458]/50 transition-all">
                <Sparkles className="h-7 w-7 text-[#F2E1D0]" />
              </div>
              <div className="text-left">
                <p className="text-3xl font-bold text-[#F2E1D0]">24/7</p>
                <p className="text-sm text-[#D4C7B4]">Қолжетімді</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F2E1D0" className="dark:fill-[#2D2D23]"/>
        </svg>
      </div>
    </section>
  )
}
