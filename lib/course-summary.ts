export const COURSE_IDS = ["python", "cpp", "csharp"] as const
export type CourseId = (typeof COURSE_IDS)[number]

export const COURSE_NAMES: Record<CourseId, string> = {
  python: "Python",
  cpp: "C++",
  csharp: "C#",
}

export const COURSE_TASKS_COUNT = 25
export const TOTAL_TASKS_ALL_COURSES = COURSE_IDS.length * COURSE_TASKS_COUNT

export const COURSE_POINTS: Record<CourseId, Record<string, number>> = {
  python: {
    "1": 10, "2": 15, "3": 20, "4": 25, "5": 30, "6": 35, "7": 40, "8": 45, "9": 50, "10": 60,
    "11": 65, "12": 70, "13": 40, "14": 75, "15": 80, "16": 85, "17": 55, "18": 50, "19": 90, "20": 95,
    "21": 60, "22": 85, "23": 80, "24": 90, "25": 100,
  },
  cpp: {
    "1": 10, "2": 15, "3": 20, "4": 25, "5": 30, "6": 35, "7": 40, "8": 40, "9": 45, "10": 50,
    "11": 55, "12": 65, "13": 70, "14": 75, "15": 50, "16": 80, "17": 85, "18": 90, "19": 55, "20": 60,
    "21": 55, "22": 85, "23": 90, "24": 80, "25": 100,
  },
  csharp: {
    "1": 10, "2": 15, "3": 20, "4": 25, "5": 30, "6": 35, "7": 40, "8": 45, "9": 50, "10": 55,
    "11": 55, "12": 50, "13": 65, "14": 70, "15": 75, "16": 55, "17": 80, "18": 85, "19": 80, "20": 90,
    "21": 55, "22": 60, "23": 90, "24": 85, "25": 100,
  },
}

export function normalizeCourseId(value: string): CourseId | null {
  return COURSE_IDS.includes(value as CourseId) ? (value as CourseId) : null
}

export function getLessonPoints(courseId: string, lessonId: string) {
  const course = normalizeCourseId(courseId)
  if (!course) return 0
  return COURSE_POINTS[course][String(lessonId)] || 0
}
