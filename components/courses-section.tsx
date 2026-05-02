"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const courses = [
  {
    id: "python",
    name: "Python",
    icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    description: "Деректер талдау және AI үшін ең танымал тіл.",
    features: [
      "25+ практикалық есептер",
      "Деректер ғылымы негіздері",
      "Машиналық оқыту кіріспе",
      "Веб-скрейпинг",
    ],
    color: "from-[#B28753]/30 to-[#854627]/30",
    borderColor: "hover:border-[#B28753]",
    popular: true,
  },
  {
    id: "cpp",
    name: "C++",
    icon: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png",
    description: "Жүйелік бағдарламалау және ойын жасау негізі.",
    features: [
      "25+ практикалық есептер",
      "Жадыны басқару",
      "Алгоритмдер мен құрылымдар",
      "Ойын әзірлеу негіздері",
    ],
    color: "from-[#7B7458]/30 to-[#5C5C4F]/30",
    borderColor: "hover:border-[#7B7458]",
    popular: false,
  },
  {
    id: "csharp",
    name: "C#",
    icon: "https://cdn-icons-png.flaticon.com/512/6132/6132221.png",
    description: "Unity ойын платформасы мен бизнеске арналған.",
    features: [
      "25+ практикалық есептер",
      "Unity негіздері",
      ".NET Framework",
      "Десктоп қосымшалар",
    ],
    color: "from-[#854627]/30 to-[#6B4423]/30",
    borderColor: "hover:border-[#854627]",
    popular: false,
  },
]

export function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  return (
    <section id="courses" className="relative py-20 md:py-32 overflow-hidden bg-[#E8DED0]">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#B28753]/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-[#854627]/10 blur-3xl" />
      </div>
      
      <div className="container relative px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#854627]/10 border border-[#854627]/20 px-5 py-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#854627] opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#854627]"></span>
            </span>
            <span className="text-sm font-semibold text-[#854627]">Курстарды таңдаңыз</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-[#2D2D23]">
            Бағдарламалау <span className="text-[#854627]">тілдері</span>
          </h2>
          <p className="mb-16 text-lg text-[#5C5C4F] max-w-2xl mx-auto leading-relaxed">
            Өзіңізге сәйкес келетін бағдарламалау тілін таңдаңыз және IT мамандығыңызды бастаңыз
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {courses.map((course) => (
            <Card
              key={course.id}
              className={cn(
                "group relative cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-[#FDFAF6] dark:bg-[#3A3A2E]",
                selectedCourse === course.id
                  ? "border-2 border-[#B28753] ring-4 ring-[#B28753]/30 scale-[1.02]"
                  : `border-2 border-[#D4C7B4] dark:border-[#4A4A3E] ${course.borderColor}`
              )}
              onClick={() => setSelectedCourse(course.id)}
            >
              {/* Gradient background */}
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-40", course.color)} />

              {course.popular && (
                <Badge className="absolute right-4 top-4 bg-[#B28753] text-[#2D2D23] font-semibold">
                  Танымал
                </Badge>
              )}

              <CardHeader className="relative pb-4 text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-white dark:bg-[#2D2D23] p-4 shadow-xl border-2 border-[#D4C7B4]/50 dark:border-[#4A4A3E] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <img
                    src={course.icon}
                    alt={course.name}
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{course.name}</h3>
                <p className="text-sm text-[#5C5C4F] dark:text-[#B8A99A] leading-relaxed">{course.description}</p>
              </CardHeader>

              <CardContent className="relative">
                <ul className="space-y-3">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#854627]" />
                      <span className="text-[#2D2D23] dark:text-[#F2E1D0]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="relative pt-4">
                <Link href={`/courses/${course.id}`} className="w-full">
                  <Button
                    className={cn(
                      "w-full gap-2 font-semibold transition-all duration-300",
                      selectedCourse === course.id 
                        ? "bg-[#854627] hover:bg-[#6B3720] text-[#F2E1D0]" 
                        : "bg-[#B28753] hover:bg-[#9A7346] text-[#2D2D23]"
                    )}
                  >
                    {selectedCourse === course.id ? "Тапсырмаларға өту" : "Оқуды бастау"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {selectedCourse && (
          <div className="mx-auto mt-16 max-w-3xl">
            <Card className="border-2 border-[#B28753]/30 bg-[#F2E1D0]/80 dark:bg-[#3A3A2E]/80 backdrop-blur-sm shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#854627] mb-4">
                  <CheckCircle2 className="h-8 w-8 text-[#F2E1D0]" />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">
                  {courses.find((c) => c.id === selectedCourse)?.name} курсына дайынсыз ба?
                </h3>
                <p className="mb-6 text-[#5C5C4F] dark:text-[#B8A99A]">
                  Сіз {courses.find((c) => c.id === selectedCourse)?.name} тілін таңдадыңыз. 
                  25 тапсырманы орындап, кәсіпқой болыңыз!
                </p>
                <Link href={`/courses/${selectedCourse}`}>
                  <Button size="lg" className="gap-2 bg-[#854627] hover:bg-[#6B3720] text-[#F2E1D0] px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                    Тапсырмаларды көру <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
