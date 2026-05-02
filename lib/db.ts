import { isSupabaseConfigured, supabase } from "@/lib/supabase"
import { getLocalProgress, saveLocalProgress } from "@/lib/local-progress"
import { COURSE_IDS, COURSE_NAMES, TOTAL_TASKS_ALL_COURSES, getLessonPoints } from "@/lib/course-summary"
import { readLocalAnalytics, trackLocalVisit } from "@/lib/analytics"

export interface AppProfile {
  id?: string
  firstName: string
  lastName: string
  email: string
  phone: string
  selectedCourse: string
  registeredAt: string
}


export interface ProgressSummary {
  completedTasks: number
  totalTasks: number
  totalPoints: number
  activeCourses: number
  todayTasks: number
  selectedCourseCompleted: number
  byCourse: { courseId: string; courseName: string; completed: number; points: number }[]
}

export async function getProgressItems() {
  const local = getLocalProgress()
    .filter((item) => item.completed)
    .map((item) => ({ courseId: item.courseId, lessonId: String(item.lessonId), completedAt: item.completedAt }))

  if (!isSupabaseConfigured) return local

  const { data: userData } = await supabase.auth.getUser()
  const user = userData?.user
  if (!user) return local

  const { data, error } = await supabase
    .from("progress")
    .select("course_id, lesson_id, completed_at")
    .eq("user_id", user.id)
    .eq("completed", true)

  if (error || !data) return local

  return data.map((item: any) => ({
    courseId: String(item.course_id),
    lessonId: String(item.lesson_id),
    completedAt: String(item.completed_at || ""),
  }))
}

export async function getProgressSummary(selectedCourse = "python"): Promise<ProgressSummary> {
  const items = await getProgressItems()
  const unique = new Map<string, { courseId: string; lessonId: string; completedAt: string }>()

  for (const item of items) {
    if (!item.courseId || !item.lessonId) continue
    unique.set(`${item.courseId}:${item.lessonId}`, item)
  }

  const rows = Array.from(unique.values())
  const today = new Date().toISOString().slice(0, 10)
  const byCourse = COURSE_IDS.map((courseId) => {
    const courseRows = rows.filter((item) => item.courseId === courseId)
    return {
      courseId,
      courseName: COURSE_NAMES[courseId],
      completed: courseRows.length,
      points: courseRows.reduce((sum, item) => sum + getLessonPoints(item.courseId, item.lessonId), 0),
    }
  })

  return {
    completedTasks: rows.length,
    totalTasks: TOTAL_TASKS_ALL_COURSES,
    totalPoints: rows.reduce((sum, item) => sum + getLessonPoints(item.courseId, item.lessonId), 0),
    activeCourses: byCourse.filter((item) => item.completed > 0).length,
    todayTasks: rows.filter((item) => item.completedAt?.slice(0, 10) === today).length,
    selectedCourseCompleted: rows.filter((item) => item.courseId === selectedCourse).length,
    byCourse,
  }
}

export interface AdminStats {
  visits: number
  users: number
  completed: number
  activeUsers: number
  coursesStarted: number
  lastVisit: string
}

export interface AdminDashboardData {
  stats: AdminStats
  visitsByDay: { date: string; visits: number }[]
  progressByCourse: { course: string; completed: number }[]
  pageViews: { page: string; visits: number }[]
  recentUsers: { id: string; name: string; email: string; course: string; createdAt: string }[]
  recentProgress: { id: string; userEmail: string; course: string; lesson: string; completedAt: string }[]
}

export function saveProfileLocal(profile: AppProfile) {
  if (typeof window === "undefined") return
  localStorage.setItem("userProfile", JSON.stringify(profile))
  window.dispatchEvent(new Event("userProfileChanged"))
}

export function readProfileLocal(): AppProfile | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem("userProfile")
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export async function loadProfile(): Promise<AppProfile | null> {
  const local = readProfileLocal()

  if (!isSupabaseConfigured) return local

  const { data: userData } = await supabase.auth.getUser()
  const user = userData?.user
  if (!user) return local

  const { data } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, email, phone, selected_course, created_at")
    .eq("id", user.id)
    .maybeSingle()

  const meta = user.user_metadata || {}
  const profile: AppProfile = {
    id: user.id,
    firstName: data?.first_name || meta.firstName || local?.firstName || "Студент",
    lastName: data?.last_name || meta.lastName || local?.lastName || "",
    email: data?.email || user.email || local?.email || "",
    phone: data?.phone || meta.phone || local?.phone || "",
    selectedCourse: data?.selected_course || meta.selectedCourse || local?.selectedCourse || "python",
    registeredAt: data?.created_at || user.created_at || local?.registeredAt || new Date().toISOString(),
  }

  saveProfileLocal(profile)
  return profile
}

export async function upsertProfile(profile: AppProfile) {
  saveProfileLocal(profile)

  if (!isSupabaseConfigured || !profile.id) return

  await supabase.from("profiles").upsert({
    id: profile.id,
    first_name: profile.firstName,
    last_name: profile.lastName,
    email: profile.email,
    phone: profile.phone,
    selected_course: profile.selectedCourse || "python",
  })
}

export async function markLessonComplete(courseId: string, lessonId: string) {
  saveLocalProgress(courseId, lessonId)

  if (!isSupabaseConfigured) return

  const { data: userData } = await supabase.auth.getUser()
  const user = userData?.user
  if (!user) return

  await supabase.from("progress").upsert(
    {
      user_id: user.id,
      course_id: courseId,
      lesson_id: lessonId,
      completed: true,
      completed_at: new Date().toISOString(),
    },
    { onConflict: "user_id,course_id,lesson_id" }
  )
}

export async function getCompletedLessons(courseId?: string) {
  const local = getLocalProgress().filter((item) => item.completed)

  if (!isSupabaseConfigured) {
    return courseId ? local.filter((item) => item.courseId === courseId).map((item) => item.lessonId) : local.map((item) => item.lessonId)
  }

  const { data: userData } = await supabase.auth.getUser()
  const user = userData?.user
  if (!user) {
    return courseId ? local.filter((item) => item.courseId === courseId).map((item) => item.lessonId) : local.map((item) => item.lessonId)
  }

  let query = supabase.from("progress").select("lesson_id, course_id").eq("user_id", user.id).eq("completed", true)
  if (courseId) query = query.eq("course_id", courseId)

  const { data, error } = await query
  if (error || !data) {
    return courseId ? local.filter((item) => item.courseId === courseId).map((item) => item.lessonId) : local.map((item) => item.lessonId)
  }

  return data.map((item: any) => String(item.lesson_id))
}

export async function trackVisit() {
  trackLocalVisit()

  // Supabase-қа visit жазуды VisitTracker атқарады.
  // Мұнда жаздырмаймыз, әйтпесе NULL және duplicate жазбалар пайда болады.
  return
}

export async function isCurrentUserAdmin() {
  if (typeof window !== "undefined" && !isSupabaseConfigured) {
    return localStorage.getItem("adminSession") === "true"
  }

  if (!isSupabaseConfigured) return false

  const { data: userData } = await supabase.auth.getUser()
  const user = userData?.user
  if (!user?.email) return false

  const { data, error } = await supabase
    .from("admin_users")
    .select("email")
    .eq("email", user.email)
    .maybeSingle()

  return !error && Boolean(data)
}

export async function signInAdmin(email: string, password: string) {
  if (!isSupabaseConfigured) {
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@codeschool.kz"
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin12345"

    if (email === adminEmail && password === adminPassword) {
      if (typeof window !== "undefined") localStorage.setItem("adminSession", "true")
      return { ok: true, error: "" }
    }

    return { ok: false, error: "Admin логин немесе құпиясөз қате." }
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { ok: false, error: "Admin логин немесе құпиясөз қате." }

  const allowed = await isCurrentUserAdmin()
  if (!allowed) {
    await supabase.auth.signOut()
    return { ok: false, error: "Бұл аккаунт admin ретінде белгіленбеген." }
  }

  return { ok: true, error: "" }
}

export async function signOutAdmin() {
  if (typeof window !== "undefined") localStorage.removeItem("adminSession")
  if (isSupabaseConfigured) await supabase.auth.signOut()
}

function dateLabel(value: string) {
  return new Date(value).toLocaleDateString("kk-KZ", { day: "2-digit", month: "2-digit" })
}

function lastSevenDays() {
  return Array.from({ length: 7 }).map((_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    return date.toISOString().slice(0, 10)
  })
}

function emptyDashboard(): AdminDashboardData {
  return {
    stats: { visits: 0, users: 0, completed: 0, activeUsers: 0, coursesStarted: 0, lastVisit: "" },
    visitsByDay: lastSevenDays().map((date) => ({ date: dateLabel(date), visits: 0 })),
    progressByCourse: [],
    pageViews: [],
    recentUsers: [],
    recentProgress: [],
  }
}

export async function getAdminStats(): Promise<AdminStats> {
  const data = await getAdminDashboardData()
  return data.stats
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const localProfile = readProfileLocal()
  const localAnalytics = readLocalAnalytics()
  const localProgress = getLocalProgress().filter((item) => item.completed)

  const fallback: AdminDashboardData = {
    stats: {
      visits: localAnalytics.visits || 0,
      users: localProfile ? 1 : 0,
      completed: localProgress.length,
      activeUsers: localProfile && localProgress.length > 0 ? 1 : 0,
      coursesStarted: new Set(localProgress.map((item) => item.courseId)).size,
      lastVisit: localAnalytics.lastVisit || "",
    },
    visitsByDay: lastSevenDays().map((date) => ({ date: dateLabel(date), visits: date === new Date().toISOString().slice(0, 10) ? localAnalytics.visits || 0 : 0 })),
    progressByCourse: Object.entries(
      localProgress.reduce<Record<string, number>>((acc, item) => {
        acc[item.courseId] = (acc[item.courseId] || 0) + 1
        return acc
      }, {})
    ).map(([course, completed]) => ({ course, completed })),
    pageViews: [{ page: "/", visits: localAnalytics.visits || 0 }],
    recentUsers: localProfile
      ? [
          {
            id: localProfile.id || "local",
            name: `${localProfile.firstName} ${localProfile.lastName}`.trim() || "Студент",
            email: localProfile.email,
            course: localProfile.selectedCourse,
            createdAt: localProfile.registeredAt,
          },
        ]
      : [],
    recentProgress: localProgress.slice(-6).reverse().map((item, index) => ({
      id: `local-${index}`,
      userEmail: localProfile?.email || "local user",
      course: item.courseId,
      lesson: item.lessonId,
      completedAt: item.completedAt || new Date().toISOString(),
    })),
  }

  if (!isSupabaseConfigured) return fallback

  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6)
  sevenDaysAgo.setHours(0, 0, 0, 0)

  const [visitsRes, usersRes, progressRes, lastVisitRes, recentUsersRes, recentProgressRes, visitsChartRes, pageViewsRes] = await Promise.all([
    supabase.from("visits").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("progress").select("id", { count: "exact", head: true }).eq("completed", true),
    supabase.from("visits").select("created_at").order("created_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("profiles").select("id, first_name, last_name, email, selected_course, created_at").order("created_at", { ascending: false }).limit(6),
    supabase.from("progress").select("id, user_id, course_id, lesson_id, completed_at").eq("completed", true).order("completed_at", { ascending: false }).limit(8),
    supabase.from("visits").select("created_at, user_id").gte("created_at", sevenDaysAgo.toISOString()).order("created_at", { ascending: true }).limit(1000),
    supabase.from("visits").select("page").limit(1000),
  ])

  if (visitsRes.error || usersRes.error || progressRes.error) return fallback

  const progressRows = recentProgressRes.data || []
  const uniqueUserIds = Array.from(new Set(progressRows.map((row: any) => row.user_id).filter(Boolean)))
  let emailMap = new Map<string, string>()

  if (uniqueUserIds.length > 0) {
    const { data: profiles } = await supabase.from("profiles").select("id, email").in("id", uniqueUserIds)
    emailMap = new Map((profiles || []).map((profile: any) => [profile.id, profile.email]))
  }

  const visitsByDayMap = new Map(lastSevenDays().map((date) => [date, 0]))
  const activeUsersSet = new Set<string>()
  ;(visitsChartRes.data || []).forEach((visit: any) => {
    const key = String(visit.created_at).slice(0, 10)
    visitsByDayMap.set(key, (visitsByDayMap.get(key) || 0) + 1)
    if (visit.user_id) activeUsersSet.add(visit.user_id)
  })

  const courseCount = new Map<string, number>()
  ;(progressRows || []).forEach((row: any) => {
    courseCount.set(row.course_id, (courseCount.get(row.course_id) || 0) + 1)
  })

  const pageCount = new Map<string, number>()
  ;(pageViewsRes.data || []).forEach((row: any) => {
    const page = row.page || "/"
    pageCount.set(page, (pageCount.get(page) || 0) + 1)
  })

  return {
    stats: {
      visits: visitsRes.count ?? fallback.stats.visits,
      users: usersRes.count ?? fallback.stats.users,
      completed: progressRes.count ?? fallback.stats.completed,
      activeUsers: activeUsersSet.size,
      coursesStarted: courseCount.size,
      lastVisit: lastVisitRes.data?.created_at || fallback.stats.lastVisit,
    },
    visitsByDay: Array.from(visitsByDayMap.entries()).map(([date, visits]) => ({ date: dateLabel(date), visits })),
    progressByCourse: Array.from(courseCount.entries()).map(([course, completed]) => ({ course, completed })),
    pageViews: Array.from(pageCount.entries())
      .map(([page, visits]) => ({ page, visits }))
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 6),
    recentUsers: (recentUsersRes.data || []).map((user: any) => ({
      id: user.id,
      name: `${user.first_name || ""} ${user.last_name || ""}`.trim() || "Студент",
      email: user.email || "",
      course: user.selected_course || "python",
      createdAt: user.created_at,
    })),
    recentProgress: progressRows.map((item: any) => ({
      id: item.id,
      userEmail: emailMap.get(item.user_id) || item.user_id || "unknown",
      course: item.course_id,
      lesson: item.lesson_id,
      completedAt: item.completed_at,
    })),
  }
}
