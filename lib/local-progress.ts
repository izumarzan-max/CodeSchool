export type CourseId = "python" | "cpp" | "csharp"

export interface LocalProgressItem {
  courseId: string
  lessonId: string
  completed: boolean
  completedAt: string
}

const PROGRESS_KEY = "courseProgress"

export function getLocalProgress(): LocalProgressItem[] {
  if (typeof window === "undefined") return []
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]")
  } catch {
    return []
  }
}

export function saveLocalProgress(courseId: string, lessonId: string) {
  if (typeof window === "undefined") return []
  const list = getLocalProgress()
  const exists = list.some((item) => item.courseId === courseId && item.lessonId === lessonId)
  const next = exists
    ? list
    : [...list, { courseId, lessonId, completed: true, completedAt: new Date().toISOString() }]
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(next))
  window.dispatchEvent(new Event("courseProgressChanged"))
  return next
}

export function countCompletedProgress(courseId?: string) {
  const list = getLocalProgress().filter((item) => item.completed)
  return courseId ? list.filter((item) => item.courseId === courseId).length : list.length
}

export function isLessonCompleted(courseId: string, lessonId: string) {
  return getLocalProgress().some(
    (item) => item.courseId === courseId && item.lessonId === lessonId && item.completed
  )
}
