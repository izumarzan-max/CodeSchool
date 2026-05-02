"use client"

import { BookOpen, Clock, Trophy, Users, Star, Target, Rocket, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: BookOpen,
    title: "Тәжірибе",
    description: "Тек теория емес, әр тіл бойынша 25+ нақты практикалық есептер жинағы.",
    color: "bg-[#854627]",
  },
  {
    icon: Clock,
    title: "Қолжетімділік",
    description: "Кез келген құрылғыдан 24/7 оқу мүмкіндігі және онлайн қолдау.",
    color: "bg-[#B28753]",
  },
  {
    icon: Trophy,
    title: "Нәтиже",
    description: "Курс соңында сіздің жеке портфолиоңызда нақты жобалар болады.",
    color: "bg-[#7B7458]",
  },
  {
    icon: Users,
    title: "Қауымдастық",
    description: "Белсенді студенттер қауымдастығы және тәлімгерлік қолдау.",
    color: "bg-[#854627]",
  },
]

const stats = [
  { icon: Star, value: "500+", label: "Студенттер" },
  { icon: Target, value: "95%", label: "Аяқтау деңгейі" },
  { icon: Rocket, value: "50+", label: "Түлектер жұмыста" },
  { icon: Heart, value: "4.9", label: "Орташа баға" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-[#854627]/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[#B28753]/10 blur-3xl" />
      </div>
      
      <div className="container px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#854627]/10 border border-[#854627]/20 px-5 py-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#854627] opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#854627]"></span>
            </span>
            <span className="text-sm font-semibold text-[#854627]">Біздің артықшылықтар</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground">
            Біздің <span className="text-[#854627]">миссиямыз</span>
          </h2>
          <p className="mb-16 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Қазақстандық жастарға IT саласында табысты мансап құруға көмектесу. 
            Біз әр студенттің потенциалын ашуға ұмтыламыз.
          </p>
        </div>

        {/* Stats */}
        <div className="mx-auto max-w-4xl mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center p-6 rounded-2xl bg-card border-2 border-border/50 hover:border-[#B28753]/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#B28753]/10 mb-3">
                  <stat.icon className="h-6 w-6 text-[#B28753]" />
                </div>
                <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="group relative overflow-hidden border-2 border-border/50 bg-card backdrop-blur transition-all duration-300 hover:border-[#854627] hover:shadow-2xl hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color} text-[#F2E1D0] transition-all duration-300 group-hover:scale-110 shadow-lg`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
              <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-gradient-to-r from-[#854627] to-[#B28753] transition-all duration-500 group-hover:w-full" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
