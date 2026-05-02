"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  User, 
  Mail, 
  Phone, 
  BookOpen, 
  Trophy, 
  Clock, 
  ArrowLeft,
  Settings,
  LogOut,
  Star,
  Target,
  Calendar,
  Award
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { isSupabaseConfigured, supabase } from "@/lib/supabase"
import { loadProfile as loadUserProfile, getProgressSummary, type ProgressSummary } from "@/lib/db"

interface UserProfile {
  firstName: string
  lastName: string
  email: string
  phone: string
  selectedCourse: string
  registeredAt: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [summary, setSummary] = useState<ProgressSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const courses: Record<string, { name: string; color: string; icon: string }> = {
    python: { name: "Python", color: "bg-[#B28753]", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
    cpp: { name: "C++", color: "bg-[#7B7458]", icon: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png" },
    csharp: { name: "C#", color: "bg-[#854627]", icon: "https://cdn-icons-png.flaticon.com/512/6132/6132221.png" },
  }

  useEffect(() => {
    const loadProfile = async () => {
      const userProfile = await loadUserProfile()
      setProfile(userProfile)
      const progressSummary = await getProgressSummary(userProfile?.selectedCourse || "python")
      setSummary(progressSummary)
      setIsLoading(false)
    }

    loadProfile()
  }, [])

  const handleLogout = async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut()
    localStorage.removeItem("userProfile")
    window.dispatchEvent(new Event("userProfileChanged"))
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Жүктелуде...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Card className="w-full max-w-md border-2">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="mb-2 text-xl font-semibold">Профиль табылмады</h2>
            <p className="mb-6 text-muted-foreground">
              Профильді көру үшін алдымен тіркелуіңіз керек
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild className="w-full">
                <Link href="/register">Тіркелу</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/">Басты бетке оралу</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const courseInfo = courses[profile.selectedCourse] || courses.python
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()

  const completedTasks = summary?.completedTasks || 0
  const totalTasks = summary?.totalTasks || 75
  const totalPoints = summary?.totalPoints || 0
  const activeCourses = summary?.activeCourses || 0
  const todayTasks = summary?.todayTasks || 0
  const selectedCourseCompleted = summary?.selectedCourseCompleted || 0
  const nextTaskNumber = Math.min(selectedCourseCompleted + 1, 25)
  const nextAchievementTarget = completedTasks < 5 ? 5 : completedTasks < 10 ? 10 : completedTasks < 25 ? 25 : completedTasks < 50 ? 50 : 75
  const tasksUntilAchievement = Math.max(nextAchievementTarget - completedTasks, 0)
  const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

  return (
    <div className="min-h-screen bg-[#F2E1D0] dark:bg-[#2D2D23]">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[#854627]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#B28753]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#7B7458]/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-[#5C5C4F] dark:text-[#B8A99A] hover:text-[#854627] dark:hover:text-[#B28753] transition-colors font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Басты бетке
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] hover:bg-[#D4C7B4]/50 dark:hover:bg-[#4A4A3E]/50">
              <Settings className="h-5 w-5 text-[#5C5C4F] dark:text-[#B8A99A]" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] hover:bg-[#854627]/10 dark:hover:bg-[#854627]/20">
              <LogOut className="h-5 w-5 text-[#854627]" />
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card */}
          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] shadow-xl lg:col-span-1 bg-[#FDFAF6] dark:bg-[#3A3A2E]">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4">
                <Avatar className="h-28 w-28 border-4 border-[#854627]/30 shadow-lg">
                  <AvatarFallback className="bg-[#854627] text-3xl font-bold text-[#F2E1D0]">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              <CardTitle className="text-2xl text-[#2D2D23] dark:text-[#F2E1D0]">
                {profile.firstName} {profile.lastName}
              </CardTitle>
              <Badge className="mx-auto mt-2 bg-[#854627]/10 text-[#854627] hover:bg-[#854627]/20 font-semibold">
                Студент
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator className="bg-[#D4C7B4] dark:bg-[#4A4A3E]" />
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-[#7B7458]" />
                  <span className="text-[#5C5C4F] dark:text-[#B8A99A]">{profile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-[#7B7458]" />
                  <span className="text-[#5C5C4F] dark:text-[#B8A99A]">{profile.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-[#7B7458]" />
                  <span className="text-[#5C5C4F] dark:text-[#B8A99A]">
                    {new Date(profile.registeredAt).toLocaleDateString("kk-KZ", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </span>
                </div>
              </div>

              <Separator className="bg-[#D4C7B4] dark:bg-[#4A4A3E]" />

              {/* Current Course */}
              <div className="rounded-xl bg-[#D4C7B4]/30 dark:bg-[#4A4A3E]/50 p-4 border border-[#D4C7B4] dark:border-[#4A4A3E]">
                <p className="mb-2 text-xs font-semibold text-[#7B7458] uppercase tracking-wider">
                  Таңдалған курс
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FDFAF6] dark:bg-[#2D2D23] p-2 shadow-md border border-[#D4C7B4] dark:border-[#4A4A3E]">
                    <img src={courseInfo.icon} alt={courseInfo.name} className="h-9 w-9" />
                  </div>
                  <div>
                    <p className="font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{courseInfo.name}</p>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">Бағдарламалау тілі</p>
                  </div>
                </div>
              </div>

              <Button asChild className="w-full bg-[#854627] hover:bg-[#6B3720] text-[#F2E1D0] font-semibold py-6 shadow-lg">
                <Link href={`/courses/${profile.selectedCourse}`}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Оқуды жалғастыру
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Stats and Progress */}
          <div className="space-y-6 lg:col-span-2">
            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="border-2 border-[#854627]/30 bg-[#854627]/10">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#854627]">
                      <Target className="h-6 w-6 text-[#F2E1D0]" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{completedTasks}</p>
                      <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A] font-medium">Орындалған</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#B28753]/30 bg-[#B28753]/10">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B28753]">
                      <BookOpen className="h-6 w-6 text-[#2D2D23]" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{activeCourses}</p>
                      <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A] font-medium">Басталған курс</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#7B7458]/30 bg-[#7B7458]/10">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7B7458]">
                      <Star className="h-6 w-6 text-[#F2E1D0]" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{totalPoints}</p>
                      <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A] font-medium">Ұпай</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Card */}
            <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D2D23] dark:text-[#F2E1D0]">
                  <Trophy className="h-5 w-5 text-[#B28753]" />
                  Курс прогресі
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C5C4F] dark:text-[#B8A99A]">Жалпы прогресс: Python + C++ + C#</span>
                    <span className="font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{completedTasks}/{totalTasks} тапсырма</span>
                  </div>
                  <Progress value={progressPercent} className="h-3 bg-[#D4C7B4] dark:bg-[#4A4A3E] [&>div]:bg-[#854627]" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] p-4 bg-[#F2E1D0]/50 dark:bg-[#2D2D23]/50">
                    <p className="text-xs text-[#7B7458] font-semibold mb-1">Таңдалған курстағы келесі тапсырма</p>
                    <p className="font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{courseInfo.name}: тапсырма #{nextTaskNumber}</p>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">Орындалғаны: {selectedCourseCompleted}/25</p>
                  </div>
                  <div className="rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] p-4 bg-[#F2E1D0]/50 dark:bg-[#2D2D23]/50">
                    <p className="text-xs text-[#7B7458] font-semibold mb-1">Келесі жетістік</p>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#B28753]" />
                      <span className="font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{nextAchievementTarget} тапсырма</span>
                    </div>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">{tasksUntilAchievement} тапсырма қалды</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D2D23] dark:text-[#F2E1D0]">
                  <BookOpen className="h-5 w-5 text-[#B28753]" />
                  Курстар бойынша нақты нәтиже
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {summary?.byCourse.map((item) => (
                  <div key={item.courseId} className="rounded-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] p-4 bg-[#F2E1D0]/50 dark:bg-[#2D2D23]/50">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-bold text-[#2D2D23] dark:text-[#F2E1D0]">{item.courseName}</span>
                      <span className="text-[#5C5C4F] dark:text-[#B8A99A]">{item.completed}/25 тапсырма · {item.points} ұпай</span>
                    </div>
                    <Progress value={(item.completed / 25) * 100} className="h-2 bg-[#D4C7B4] dark:bg-[#4A4A3E] [&>div]:bg-[#854627]" />
                  </div>
                ))}
                <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">
                  Бұл мәліметтер Python, C++ және C# тапсырмаларын орындаған кезде автоматты түрде жаңарады.
                </p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D2D23] dark:text-[#F2E1D0]">
                  <Award className="h-5 w-5 text-[#B28753]" />
                  Жетістіктер
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex flex-col items-center rounded-2xl border-2 border-[#854627]/30 bg-[#854627]/10 p-5 text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#854627]">
                      <Star className="h-7 w-7 text-[#F2E1D0]" />
                    </div>
                    <p className="font-bold text-sm text-[#2D2D23] dark:text-[#F2E1D0]">Бастамашы</p>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">{completedTasks >= 1 ? "Ашылды" : "1 тапсырма керек"}</p>
                  </div>
                  <div className="flex flex-col items-center rounded-2xl border-2 border-[#B28753]/30 bg-[#B28753]/10 p-5 text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#B28753]">
                      <Trophy className="h-7 w-7 text-[#2D2D23]" />
                    </div>
                    <p className="font-bold text-sm text-[#2D2D23] dark:text-[#F2E1D0]">5 тапсырма</p>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">{completedTasks >= 5 ? "Ашылды" : `${5 - completedTasks} тапсырма қалды`}</p>
                  </div>
                  <div className="flex flex-col items-center rounded-2xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E] p-5 text-center opacity-60">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4C7B4] dark:bg-[#4A4A3E]">
                      <Target className="h-7 w-7 text-[#5C5C4F] dark:text-[#B8A99A]" />
                    </div>
                    <p className="font-bold text-sm text-[#2D2D23] dark:text-[#F2E1D0]">10 тапсырма</p>
                    <p className="text-xs text-[#5C5C4F] dark:text-[#B8A99A]">{completedTasks >= 10 ? "Ашылды" : `${10 - completedTasks} тапсырма қалды`}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
