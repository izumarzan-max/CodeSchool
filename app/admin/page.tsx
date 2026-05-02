"use client"

import { useEffect, useState } from "react"
import type { FormEvent, ReactNode } from "react"
import Link from "next/link"
import { Activity, ArrowLeft, BarChart3, BookOpen, Eye, Lock, LogOut, RefreshCw, Shield, Users, Zap } from "lucide-react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getAdminDashboardData, isCurrentUserAdmin, signInAdmin, signOutAdmin, type AdminDashboardData } from "@/lib/db"
import { isSupabaseConfigured, supabase } from "@/lib/supabase"

const emptyData: AdminDashboardData = {
  stats: { visits: 0, users: 0, completed: 0, activeUsers: 0, coursesStarted: 0, lastVisit: "" },
  visitsByDay: [],
  progressByCourse: [],
  pageViews: [],
  recentUsers: [],
  recentProgress: [],
}

export default function AdminPage() {
  const [dashboard, setDashboard] = useState<AdminDashboardData>(emptyData)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [admin, setAdmin] = useState(false)

  const loadDashboard = async () => {
    const allowed = await isCurrentUserAdmin()
    setAdmin(allowed)

    if (allowed) {
      const data = await getAdminDashboardData()
      setDashboard(data)
    }

    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  useEffect(() => {
    if (!admin || !isSupabaseConfigured) return

    const channel = supabase
      .channel("admin-dashboard-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "visits" }, loadDashboard)
      .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, loadDashboard)
      .on("postgres_changes", { event: "*", schema: "public", table: "progress" }, loadDashboard)
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [admin])

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const result = await signInAdmin(email, password)
    if (!result.ok) {
      setError(result.error)
      setLoading(false)
      return
    }

    await loadDashboard()
  }

  const handleLogout = async () => {
    await signOutAdmin()
    setAdmin(false)
    setEmail("")
    setPassword("")
    setDashboard(emptyData)
  }

  const manualRefresh = async () => {
    setRefreshing(true)
    await loadDashboard()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F2E1D0] dark:bg-[#2D2D23] px-4 py-8 flex items-center justify-center">
        <p className="text-[#5C5C4F] dark:text-[#B8A99A]">Admin құқық тексеріліп жатыр...</p>
      </div>
    )
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-[#F2E1D0] dark:bg-[#2D2D23] px-4 py-8">
        <div className="container mx-auto max-w-md">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-[#5C5C4F] hover:text-[#854627]">
            <ArrowLeft className="h-4 w-4" />
            Басты бетке оралу
          </Link>

          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E] shadow-xl">
            <CardHeader>
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#854627]">
                <Lock className="h-7 w-7 text-[#F2E1D0]" />
              </div>
              <CardTitle className="text-center text-2xl text-[#2D2D23] dark:text-[#F2E1D0]">Admin кіру</CardTitle>
              <p className="text-center text-sm text-[#5C5C4F] dark:text-[#B8A99A]">
                Бұл бет тек сайт әкімшісіне арналған. Жай қолданушы аккаунтымен кірмейді.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <Input
                  type="email"
                  placeholder="Admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-[#D4C7B4] bg-white dark:bg-[#2D2D23]"
                />
                <Input
                  type="password"
                  placeholder="Admin құпиясөз"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-[#D4C7B4] bg-white dark:bg-[#2D2D23]"
                />
                {error && <p className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">{error}</p>}
                <Button type="submit" className="w-full bg-[#854627] hover:bg-[#6B3720] text-[#F2E1D0]">
                  Admin панельге кіру
                </Button>
              </form>

              {!isSupabaseConfigured && (
                <p className="mt-4 text-xs text-[#5C5C4F] dark:text-[#B8A99A]">
                  Supabase қосылмаған кезде уақытша admin: admin@codeschool.kz / admin12345. Оны .env.local ішінде ауыстырыңыз.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F2E1D0] dark:bg-[#2D2D23] px-4 py-8">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#5C5C4F] hover:text-[#854627]">
            <ArrowLeft className="h-4 w-4" />
            Басты бетке оралу
          </Link>
          <div className="flex gap-2">
            <Button onClick={manualRefresh} variant="outline" className="border-[#854627] text-[#854627]" disabled={refreshing}>
              <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Жаңарту
            </Button>
            <Button onClick={handleLogout} variant="outline" className="border-[#854627] text-[#854627]">
              <LogOut className="mr-2 h-4 w-4" />
              Admin шығу
            </Button>
          </div>
        </div>

        <div className="mb-8 rounded-2xl bg-[#FDFAF6] dark:bg-[#3A3A2E] p-6 shadow-xl border-2 border-[#D4C7B4] dark:border-[#4A4A3E]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#854627]">
                <Shield className="h-6 w-6 text-[#F2E1D0]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#2D2D23] dark:text-[#F2E1D0]">Admin Dashboard</h1>
                <p className="text-[#5C5C4F] dark:text-[#B8A99A]">
                  Қолданушылар, прогресс, кіру саны және real-time аналитика.
                </p>
              </div>
            </div>
            <div className="rounded-full bg-[#854627]/10 px-4 py-2 text-sm font-medium text-[#854627]">
              {isSupabaseConfigured ? "Supabase live mode" : "Local demo mode"}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <MetricCard title="Кіру саны" value={dashboard.stats.visits} icon={<Eye className="h-5 w-5" />} />
          <MetricCard title="Қолданушылар" value={dashboard.stats.users} icon={<Users className="h-5 w-5" />} />
          <MetricCard title="Орындалған task" value={dashboard.stats.completed} icon={<Activity className="h-5 w-5" />} />
          <MetricCard title="Белсенді user" value={dashboard.stats.activeUsers} icon={<Zap className="h-5 w-5" />} />
          <MetricCard title="Басталған курс" value={dashboard.stats.coursesStarted} icon={<BookOpen className="h-5 w-5" />} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#2D2D23] dark:text-[#F2E1D0]">
                <BarChart3 className="h-5 w-5 text-[#854627]" />
                Соңғы 7 күндегі кіру
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboard.visitsByDay}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="visits" stroke="#854627" fill="#854627" fillOpacity={0.18} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#2D2D23] dark:text-[#F2E1D0]">
                <Activity className="h-5 w-5 text-[#854627]" />
                Курстар бойынша прогресс
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboard.progressByCourse}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="completed" fill="#854627" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
            <CardHeader><CardTitle className="text-[#2D2D23] dark:text-[#F2E1D0]">Көп қаралған беттер</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {dashboard.pageViews.length === 0 ? <EmptyText text="Әлі мәлімет жоқ" /> : dashboard.pageViews.map((page) => (
                <div key={page.page} className="flex items-center justify-between rounded-xl bg-[#F2E1D0]/60 dark:bg-[#2D2D23] px-3 py-2">
                  <span className="text-sm text-[#2D2D23] dark:text-[#F2E1D0]">{page.page}</span>
                  <span className="font-bold text-[#854627]">{page.visits}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E] lg:col-span-2">
            <CardHeader><CardTitle className="text-[#2D2D23] dark:text-[#F2E1D0]">Соңғы тіркелген қолданушылар</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-[#5C5C4F] dark:text-[#B8A99A]">
                  <tr className="border-b border-[#D4C7B4] dark:border-[#4A4A3E]"><th className="py-2">Аты</th><th>Email</th><th>Курс</th><th>Күні</th></tr>
                </thead>
                <tbody>
                  {dashboard.recentUsers.length === 0 ? (
                    <tr><td colSpan={4} className="py-4 text-[#5C5C4F]">Әлі қолданушы жоқ</td></tr>
                  ) : dashboard.recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-[#D4C7B4]/60 dark:border-[#4A4A3E] text-[#2D2D23] dark:text-[#F2E1D0]">
                      <td className="py-2 font-medium">{user.name}</td><td>{user.email}</td><td>{user.course}</td><td>{formatDate(user.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-2 border-[#D4C7B4] dark:border-[#4A4A3E] bg-[#FDFAF6] dark:bg-[#3A3A2E]">
          <CardHeader><CardTitle className="text-[#2D2D23] dark:text-[#F2E1D0]">Соңғы орындалған тапсырмалар</CardTitle></CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[#5C5C4F] dark:text-[#B8A99A]">
                <tr className="border-b border-[#D4C7B4] dark:border-[#4A4A3E]"><th className="py-2">User</th><th>Курс</th><th>Task</th><th>Уақыты</th></tr>
              </thead>
              <tbody>
                {dashboard.recentProgress.length === 0 ? (
                  <tr><td colSpan={4} className="py-4 text-[#5C5C4F]">Әлі орындалған тапсырма жоқ</td></tr>
                ) : dashboard.recentProgress.map((item) => (
                  <tr key={item.id} className="border-b border-[#D4C7B4]/60 dark:border-[#4A4A3E] text-[#2D2D23] dark:text-[#F2E1D0]">
                    <td className="py-2">{item.userEmail}</td><td>{item.course}</td><td>{item.lesson}</td><td>{formatDate(item.completedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <p className="mt-5 text-sm text-[#5C5C4F] dark:text-[#B8A99A]">
          Соңғы кіру: {dashboard.stats.lastVisit ? new Date(dashboard.stats.lastVisit).toLocaleString("kk-KZ") : "әлі жоқ"}. Real-time үшін Supabase-та visits, profiles, progress кестелері Realtime publication-ға қосулы болуы керек.
        </p>
      </div>
    </div>
  )
}

function MetricCard({ title, value, icon }: { title: string; value: number; icon: ReactNode }) {
  return (
    <Card className="border-2 border-[#854627]/25 bg-[#FDFAF6] dark:bg-[#3A3A2E]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm text-[#5C5C4F] dark:text-[#B8A99A]">
          <span className="text-[#854627]">{icon}</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold text-[#854627]">{value}</p>
      </CardContent>
    </Card>
  )
}

function EmptyText({ text }: { text: string }) {
  return <p className="text-sm text-[#5C5C4F] dark:text-[#B8A99A]">{text}</p>
}

function formatDate(value: string) {
  if (!value) return "-"
  return new Date(value).toLocaleString("kk-KZ")
}
