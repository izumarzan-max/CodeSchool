"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Circle, Code2, Trophy, Clock, Star, Lock, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { getCompletedLessons } from "@/lib/db"

const coursesData: Record<string, {
  name: string
  icon: string
  color: string
  bgColor: string
  tasks: {
    id: number
    title: string
    description: string
    difficulty: "easy" | "medium" | "hard"
    points: number
    completed: boolean
    locked: boolean
  }[]
}> = {
  python: {
    name: "Python",
    icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    color: "text-yellow-500",
    bgColor: "from-blue-500/20 to-yellow-500/20",
    tasks: [
      { id: 1, title: "Сәлем, Әлем!", description: "Бірінші Python бағдарламаңызды жазыңыз", difficulty: "easy", points: 10, completed: false, locked: false },
      { id: 2, title: "Айнымалылар", description: "Айнымалыларды жариялау және қолдану", difficulty: "easy", points: 15, completed: false, locked: false },
      { id: 3, title: "Калькулятор", description: "Қарапайым калькулятор жасаңыз", difficulty: "easy", points: 20, completed: false, locked: false },
      { id: 4, title: "Шартты операторлар", description: "if-else шарттарын қолданыңыз", difficulty: "easy", points: 25, completed: false, locked: false },
      { id: 5, title: "Циклдар", description: "for және while циклдарын меңгеріңіз", difficulty: "medium", points: 30, completed: false, locked: false },
      { id: 6, title: "Тізімдер (Lists)", description: "Тізімдермен жұмыс істеуді үйреніңіз", difficulty: "medium", points: 35, completed: false, locked: true },
      { id: 7, title: "Функциялар", description: "Өз функцияларыңызды жасаңыз", difficulty: "medium", points: 40, completed: false, locked: true },
      { id: 8, title: "Сөздіктер (Dict)", description: "Сөздіктерді қолданыңыз", difficulty: "medium", points: 45, completed: false, locked: true },
      { id: 9, title: "Файлмен жұмыс", description: "Файлдарды оқу және жазу", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 10, title: "ООП негіздері", description: "Класстар мен объекттер", difficulty: "hard", points: 60, completed: false, locked: true },
      { id: 11, title: "Мұрагерлік", description: "Класс мұрагерлігін үйреніңіз", difficulty: "hard", points: 65, completed: false, locked: true },
      { id: 12, title: "Ерекшеліктер", description: "Try-except қолдану", difficulty: "hard", points: 70, completed: false, locked: true },
      { id: 13, title: "Модульдер", description: "Модульдерді импорттау", difficulty: "medium", points: 40, completed: false, locked: true },
      { id: 14, title: "Lambda функциялар", description: "Анонимді функциялар", difficulty: "hard", points: 75, completed: false, locked: true },
      { id: 15, title: "Декораторлар", description: "Функция декораторлары", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 16, title: "Генераторлар", description: "Yield және генераторлар", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 17, title: "API сұраныстар", description: "requests кітапханасы", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 18, title: "JSON өңдеу", description: "JSON деректермен жұмыс", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 19, title: "Веб-скрейпинг", description: "BeautifulSoup қолдану", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 20, title: "Pandas негіздері", description: "Деректер талдау", difficulty: "hard", points: 95, completed: false, locked: true },
      { id: 21, title: "Matplotlib", description: "Графиктер салу", difficulty: "medium", points: 60, completed: false, locked: true },
      { id: 22, title: "NumPy", description: "Сандық есептеулер", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 23, title: "Регулярлы өрнектер", description: "Regex қолдану", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 24, title: "Деректер базасы", description: "SQLite байланыс", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 25, title: "Финалды жоба", description: "Толық қосымша жасау", difficulty: "hard", points: 100, completed: false, locked: true },
    ]
  },
  cpp: {
    name: "C++",
    icon: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png",
    color: "text-blue-500",
    bgColor: "from-blue-600/20 to-blue-400/20",
    tasks: [
      { id: 1, title: "Hello World", description: "Бірінші C++ бағдарламаңыз", difficulty: "easy", points: 10, completed: false, locked: false },
      { id: 2, title: "Деректер типтері", description: "int, float, char типтері", difficulty: "easy", points: 15, completed: false, locked: false },
      { id: 3, title: "Енгізу/Шығару", description: "cin және cout операторлары", difficulty: "easy", points: 20, completed: false, locked: false },
      { id: 4, title: "Арифметика", description: "Математикалық операциялар", difficulty: "easy", points: 25, completed: false, locked: false },
      { id: 5, title: "Шартты операторлар", description: "if-else құрылымдары", difficulty: "easy", points: 30, completed: false, locked: false },
      { id: 6, title: "Switch-case", description: "Көп тармақты таңдау", difficulty: "medium", points: 35, completed: false, locked: true },
      { id: 7, title: "For циклі", description: "For циклін меңгеру", difficulty: "medium", points: 40, completed: false, locked: true },
      { id: 8, title: "While циклі", description: "While және do-while", difficulty: "medium", points: 40, completed: false, locked: true },
      { id: 9, title: "Массивтер", description: "Бір өлшемді массивтер", difficulty: "medium", points: 45, completed: false, locked: true },
      { id: 10, title: "Көп өлшемді массив", description: "2D массивтер", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 11, title: "Функциялар", description: "Функция жариялау", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 12, title: "Рекурсия", description: "Рекурсивті функциялар", difficulty: "hard", points: 65, completed: false, locked: true },
      { id: 13, title: "Көрсеткіштер", description: "Pointer негіздері", difficulty: "hard", points: 70, completed: false, locked: true },
      { id: 14, title: "Жадыны басқару", description: "new және delete", difficulty: "hard", points: 75, completed: false, locked: true },
      { id: 15, title: "Құрылымдар", description: "struct қолдану", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 16, title: "Класстар", description: "ООП негіздері", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 17, title: "Мұрагерлік", description: "Класс мұрагерлігі", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 18, title: "Полиморфизм", description: "Virtual функциялар", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 19, title: "STL векторлар", description: "Vector контейнері", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 20, title: "STL map", description: "Map контейнері", difficulty: "medium", points: 60, completed: false, locked: true },
      { id: 21, title: "Файлмен жұмыс", description: "fstream қолдану", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 22, title: "Алгоритмдер", description: "Сұрыптау алгоритмдері", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 23, title: "Шаблондар", description: "Template функциялар", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 24, title: "Ерекшеліктер", description: "try-catch блоктары", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 25, title: "Ойын жобасы", description: "Консольді ойын жасау", difficulty: "hard", points: 100, completed: false, locked: true },
    ]
  },
  csharp: {
    name: "C#",
    icon: "https://cdn-icons-png.flaticon.com/512/6132/6132221.png",
    color: "text-purple-500",
    bgColor: "from-purple-500/20 to-purple-300/20",
    tasks: [
      { id: 1, title: "Hello World", description: "Бірінші C# бағдарламаңыз", difficulty: "easy", points: 10, completed: false, locked: false },
      { id: 2, title: "Айнымалылар", description: "Деректер типтері мен айнымалылар", difficulty: "easy", points: 15, completed: false, locked: false },
      { id: 3, title: "Console I/O", description: "ReadLine және WriteLine", difficulty: "easy", points: 20, completed: false, locked: false },
      { id: 4, title: "Операторлар", description: "Арифметикалық операторлар", difficulty: "easy", points: 25, completed: false, locked: false },
      { id: 5, title: "Шартты өрнектер", description: "if-else және switch", difficulty: "easy", points: 30, completed: false, locked: false },
      { id: 6, title: "Циклдар", description: "for, while, foreach", difficulty: "medium", points: 35, completed: false, locked: true },
      { id: 7, title: "Массивтер", description: "Array және List", difficulty: "medium", points: 40, completed: false, locked: true },
      { id: 8, title: "Әдістер", description: "Методтар жазу", difficulty: "medium", points: 45, completed: false, locked: true },
      { id: 9, title: "Параметрлер", description: "ref, out, params", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 10, title: "Класстар", description: "ООП негіздері", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 11, title: "Конструкторлар", description: "Класс конструкторлары", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 12, title: "Қасиеттер", description: "Properties қолдану", difficulty: "medium", points: 50, completed: false, locked: true },
      { id: 13, title: "Мұрагерлік", description: "Класс мұрагерлігі", difficulty: "hard", points: 65, completed: false, locked: true },
      { id: 14, title: "Интерфейстер", description: "Interface жариялау", difficulty: "hard", points: 70, completed: false, locked: true },
      { id: 15, title: "Полиморфизм", description: "virtual және override", difficulty: "hard", points: 75, completed: false, locked: true },
      { id: 16, title: "Ерекшеліктер", description: "try-catch-finally", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 17, title: "LINQ негіздері", description: "LINQ сұраныстары", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 18, title: "Делегаттар", description: "Delegate және event", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 19, title: "Lambda өрнектер", description: "Анонимді функциялар", difficulty: "hard", points: 80, completed: false, locked: true },
      { id: 20, title: "Async/Await", description: "Асинхронды программалау", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 21, title: "Файлмен жұмыс", description: "File және StreamReader", difficulty: "medium", points: 55, completed: false, locked: true },
      { id: 22, title: "JSON сериализация", description: "JSON деректермен жұмыс", difficulty: "medium", points: 60, completed: false, locked: true },
      { id: 23, title: "Entity Framework", description: "Деректер базасы", difficulty: "hard", points: 90, completed: false, locked: true },
      { id: 24, title: "WinForms негіздері", description: "GUI қосымша жасау", difficulty: "hard", points: 85, completed: false, locked: true },
      { id: 25, title: "Unity жобасы", description: "Қарапайым ойын жасау", difficulty: "hard", points: 100, completed: false, locked: true },
    ]
  }
}

const difficultyConfig = {
  easy: { label: "Оңай", color: "bg-green-500/10 text-green-600 dark:text-green-400", icon: Star },
  medium: { label: "Орташа", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400", icon: Star },
  hard: { label: "Қиын", color: "bg-red-500/10 text-red-600 dark:text-red-400", icon: Star },
}

export default function CoursePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = use(params)
  const course = coursesData[lang]
  const [tasks, setTasks] = useState(course?.tasks || [])
  const [selectedTask, setSelectedTask] = useState<number | null>(null)

  useEffect(() => {
    const loadCourseProgress = async () => {
      if (!course) return
      const completedLessons = await getCompletedLessons(lang)
      setTasks(course.tasks.map((task, index) => {
        const completed = completedLessons.includes(String(task.id))
        const previousCompleted = index === 0 || completedLessons.includes(String(course.tasks[index - 1].id))
        return {
          ...task,
          completed,
          locked: task.locked ? !previousCompleted : false,
        }
      }))
    }

    loadCourseProgress()
  }, [lang, course])

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Card className="max-w-md p-8 text-center">
          <h1 className="mb-4 text-2xl font-bold">Курс табылмады</h1>
          <p className="mb-6 text-muted-foreground">Сіз іздеген курс жоқ</p>
          <Link href="/">
            <Button>Басты бетке оралу</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const completedTasks = tasks.filter(t => t.completed).length
  const totalPoints = tasks.filter(t => t.completed).reduce((sum, t) => sum + t.points, 0)
  const progressPercent = (completedTasks / tasks.length) * 100

  const handleTaskComplete = (taskId: number) => {
    setTasks(prev => {
      const newTasks = prev.map(t => 
        t.id === taskId ? { ...t, completed: true } : t
      )
      // Unlock next task
      const currentIndex = newTasks.findIndex(t => t.id === taskId)
      if (currentIndex < newTasks.length - 1) {
        newTasks[currentIndex + 1].locked = false
      }
      return newTasks
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className={cn("bg-gradient-to-r py-8", course.bgColor)}>
        <div className="container px-4">
          <Link href="/#courses" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Курстарға оралу
          </Link>
          
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-background/90 p-4 shadow-lg backdrop-blur">
                <img src={course.icon} alt={course.name} className="h-12 w-12 object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-bold md:text-4xl">{course.name}</h1>
                <p className="text-muted-foreground">25 тапсырма - Бастаушыдан кәсіпқойға</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Card className="flex items-center gap-3 px-4 py-3">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Ұпайлар</p>
                  <p className="font-bold">{totalPoints}</p>
                </div>
              </Card>
              <Card className="flex items-center gap-3 px-4 py-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Орындалды</p>
                  <p className="font-bold">{completedTasks}/{tasks.length}</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm">
              <span>Прогресс</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="h-3" />
          </div>
        </div>
      </header>

      {/* Tasks Grid */}
      <main className="container px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tasks.map((task) => {
            const config = difficultyConfig[task.difficulty]
            const isSelected = selectedTask === task.id

            return (
              <Card
                key={task.id}
                className={cn(
                  "relative cursor-pointer transition-all duration-300",
                  task.locked && "opacity-60",
                  task.completed && "border-green-500/50 bg-green-500/5",
                  isSelected && !task.locked && "ring-2 ring-primary",
                  !task.locked && !task.completed && "hover:shadow-lg hover:border-primary/50"
                )}
                onClick={() => !task.locked && setSelectedTask(isSelected ? null : task.id)}
              >
                {task.locked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-lg z-10">
                    <Lock className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold",
                        task.completed 
                          ? "bg-green-500 text-white" 
                          : "bg-muted text-muted-foreground"
                      )}>
                        {task.completed ? <CheckCircle2 className="h-5 w-5" /> : task.id}
                      </div>
                      <div>
                        <h3 className="font-semibold leading-tight">{task.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className={config.color}>
                      {config.label}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Trophy className="h-4 w-4 text-yellow-500" />
                      <span>{task.points} XP</span>
                    </div>
                  </div>

                  {isSelected && !task.locked && !task.completed && (
                    <div className="mt-4 space-y-3 border-t pt-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Шамамен 15-20 минут</span>
                      </div>
                      <Link href={`/courses/${lang}/task/${task.id}`} onClick={(e) => e.stopPropagation()}>
                        <Button className="w-full gap-2">
                          <Play className="h-4 w-4" />
                          Тапсырманы бастау
                        </Button>
                      </Link>
                    </div>
                  )}

                  {task.completed && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Орындалды!</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
