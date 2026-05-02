"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2, Play, RotateCcw, Trophy, Lightbulb, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { getCompletedLessons, markLessonComplete } from "@/lib/db"

const tasksData: Record<string, Record<number, {
  title: string
  description: string
  theory: string
  example: string
  task: string
  hint: string
  solution: string
  expectedOutput: string
}>> = {
  python: {
    1: {
      title: "Сәлем, Әлем!",
      description: "Бірінші Python бағдарламаңызды жазыңыз",
      theory: `Python-да экранға мәтін шығару үшін print() функциясын қолданамыз.

print() функциясы дөңгелек жақшалар ішіндегі мәліметті консольге шығарады.

Мәтінді (жолды) шығару үшін оны тырнақшаға алу керек: "мәтін" немесе 'мәтін'`,
      example: `# Экранға мәтін шығару
print("Сәлем!")
print('Python тілін үйренемін')

# Бірнеше print() қолдану
print("Бірінші жол")
print("Екінші жол")`,
      task: `Экранға "Сәлем, Әлем!" деген мәтінді шығаратын бағдарлама жазыңыз.

Күтілетін нәтиже:
Сәлем, Әлем!`,
      hint: "print() функциясын қолданыңыз және мәтінді тырнақшаға алыңыз",
      solution: `print("Сәлем, Әлем!")`,
      expectedOutput: "Сәлем, Әлем!"
    },
    2: {
      title: "Айнымалылар",
      description: "Айнымалыларды жариялау және қолдану",
      theory: `Айнымалы - бұл мәліметтерді сақтайтын жады ұяшығы.

Python-да айнымалыны жариялау өте қарапайым:
атауы = мәні

Python автоматты түрде айнымалының типін анықтайды:
- int - бүтін сандар (1, 42, -5)
- float - ондық сандар (3.14, -0.5)
- str - жолдар ("Сәлем")
- bool - логикалық (True, False)`,
      example: `# Айнымалыларды жариялау
name = "Айдос"
age = 18
height = 1.75
is_student = True

# Айнымалыларды шығару
print(name)
print(age)
print("Менің атым:", name)`,
      task: `Екі айнымалы жасаңыз:
1. name - өз атыңыз
2. age - жасыңыз

Содан кейін оларды print() арқылы шығарыңыз.`,
      hint: "Мәтін үшін тырнақша қолданыңыз, сандар үшін қажет емес",
      solution: `name = "Айдос"
age = 18
print(name)
print(age)`,
      expectedOutput: "Айдос\n18"
    },
    3: {
      title: "Калькулятор",
      description: "Қарапайым калькулятор жасаңыз",
      theory: `Python-да арифметикалық операциялар:
+ қосу
- алу  
* көбейту
/ бөлу
** дәрежеге шығару
% қалдық табу
// бүтін бөлу`,
      example: `a = 10
b = 3

print(a + b)  # 13
print(a - b)  # 7
print(a * b)  # 30
print(a / b)  # 3.333...
print(a // b) # 3
print(a % b)  # 1
print(a ** b) # 1000`,
      task: `Екі санды қосатын, алатын, көбейтетін және бөлетін бағдарлама жазыңыз.
a = 15, b = 4 болсын.`,
      hint: "Әр операция үшін жеке print() қолданыңыз",
      solution: `a = 15
b = 4
print(a + b)
print(a - b)
print(a * b)
print(a / b)`,
      expectedOutput: "19\n11\n60\n3.75"
    },
    4: {
      title: "Шартты операторлар",
      description: "if-else шарттарын қолданыңыз",
      theory: `Шартты операторлар бағдарламаға шешім қабылдауға мүмкіндік береді.

if шарт:
    # шарт орындалса
elif басқа_шарт:
    # басқа шарт орындалса
else:
    # ешбір шарт орындалмаса

Салыстыру операторлары:
== тең
!= тең емес
> үлкен
< кіші
>= үлкен немесе тең
<= кіші немесе тең`,
      example: `age = 18

if age >= 18:
    print("Сіз кәмелетке толдыңыз")
else:
    print("Сіз кәмелетке толған жоқсыз")

# Бірнеше шарт
grade = 85
if grade >= 90:
    print("Өте жақсы!")
elif grade >= 70:
    print("Жақсы")
else:
    print("Қайта оқу керек")`,
      task: `Айнымалы санның оң, теріс немесе нөл екенін анықтайтын бағдарлама жазыңыз.
number = -5 болсын.`,
      hint: "if, elif, else қолданыңыз және 0-мен салыстырыңыз",
      solution: `number = -5
if number > 0:
    print("Оң сан")
elif number < 0:
    print("Теріс сан")
else:
    print("Нөл")`,
      expectedOutput: "Теріс сан"
    },
    5: {
      title: "Циклдар",
      description: "for және while циклдарын меңгеріңіз",
      theory: `Циклдар кодты қайталап орындауға мүмкіндік береді.

for циклі - белгілі рет қайталау үшін:
for i in range(n):
    # n рет орындалады

while циклі - шарт орындалғанша:
while шарт:
    # шарт True болғанша орындалады

range(n) - 0-ден n-1-ге дейінгі сандар
range(a, b) - a-дан b-1-ге дейін
range(a, b, step) - қадаммен`,
      example: `# 1-ден 5-ке дейін санау
for i in range(1, 6):
    print(i)

# while циклі
count = 0
while count < 3:
    print("Сәлем!")
    count += 1`,
      task: `1-ден 10-ға дейінгі сандарды шығаратын бағдарлама жазыңыз (for циклін қолданыңыз).`,
      hint: "range(1, 11) қолданыңыз",
      solution: `for i in range(1, 11):
    print(i)`,
      expectedOutput: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10"
    }
  },
  cpp: {
    1: {
      title: "Hello World",
      description: "Бірінші C++ бағдарламаңыз",
      theory: `C++ бағдарламасының негізгі құрылымы:

#include <iostream> - енгізу/шығару кітапханасы
using namespace std; - стандартты кеңістік
int main() - негізгі функция
cout << "мәтін"; - экранға шығару
endl - жаңа жолға көшу`,
      example: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello!" << endl;
    cout << "I love C++" << endl;
    return 0;
}`,
      task: `Экранға "Hello, World!" деген мәтінді шығаратын бағдарлама жазыңыз.`,
      hint: "cout << қолданыңыз және мәтінді тырнақшаға алыңыз",
      solution: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
      expectedOutput: "Hello, World!"
    },
    2: {
      title: "Деректер типтері",
      description: "int, float, char типтері",
      theory: `C++ негізгі деректер типтері:

int - бүтін сандар (-2147483648 ... 2147483647)
float - ондық сандар (7 цифр дәлдік)
double - ондық сандар (15 цифр дәлдік)
char - бір символ
string - жол (мәтін)
bool - true/false`,
      example: `#include <iostream>
using namespace std;

int main() {
    int age = 18;
    float height = 1.75;
    char grade = 'A';
    string name = "Aidos";
    bool isStudent = true;
    
    cout << name << endl;
    cout << age << endl;
    return 0;
}`,
      task: `Өз атыңызды (string) және жасыңызды (int) айнымалыға сақтап, экранға шығарыңыз.`,
      hint: "#include <string> қосуды ұмытпаңыз",
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Aidos";
    int age = 18;
    cout << name << endl;
    cout << age << endl;
    return 0;
}`,
      expectedOutput: "Aidos\n18"
    }
  },
  csharp: {
    1: {
      title: "Hello World",
      description: "Бірінші C# бағдарламаңыз",
      theory: `C# бағдарламасының негізгі құрылымы:

using System; - жүйелік кітапхана
namespace - атау кеңістігі
class - класс
static void Main() - негізгі метод
Console.WriteLine() - экранға шығару`,
      example: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello!");
        Console.WriteLine("I love C#");
    }
}`,
      task: `Экранға "Hello, World!" деген мәтінді шығаратын бағдарлама жазыңыз.`,
      hint: "Console.WriteLine() қолданыңыз",
      solution: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}`,
      expectedOutput: "Hello, World!"
    },
    2: {
      title: "Айнымалылар",
      description: "Деректер типтері мен айнымалылар",
      theory: `C# негізгі деректер типтері:

int - бүтін сандар
double - ондық сандар
string - жол (мәтін)
bool - true/false
char - бір символ

Айнымалы жариялау: тип атауы = мәні;`,
      example: `using System;

class Program
{
    static void Main()
    {
        string name = "Aidos";
        int age = 18;
        double height = 1.75;
        
        Console.WriteLine(name);
        Console.WriteLine(age);
    }
}`,
      task: `Өз атыңызды (string) және жасыңызды (int) айнымалыға сақтап, экранға шығарыңыз.`,
      hint: "Console.WriteLine() әр айнымалы үшін қолданыңыз",
      solution: `using System;

class Program
{
    static void Main()
    {
        string name = "Aidos";
        int age = 18;
        Console.WriteLine(name);
        Console.WriteLine(age);
    }
}`,
      expectedOutput: "Aidos\n18"
    }
  }
}

export default function TaskPage({ params }: { params: Promise<{ lang: string; taskId: string }> }) {
  const { lang, taskId } = use(params)
  const taskNum = parseInt(taskId)
  const task = tasksData[lang]?.[taskNum]
  
  const [code, setCode] = useState("")
  const [output, setOutput] = useState("")
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [hasRun, setHasRun] = useState(false)



  useEffect(() => {
    const loadProgress = async () => {
      const completed = await getCompletedLessons(lang)
      setIsSaved(completed.includes(taskId))
    }

    loadProgress()
  }, [lang, taskId])

  const saveProgress = async () => {
    await markLessonComplete(lang, taskId)
    setIsSaved(true)
  }

  const langNames: Record<string, string> = {
    python: "Python",
    cpp: "C++",
    csharp: "C#"
  }

  if (!task) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Card className="max-w-md p-8 text-center">
          <h1 className="mb-4 text-2xl font-bold">Тапсырма табылмады</h1>
          <Link href={`/courses/${lang}`}>
            <Button>Тапсырмаларға оралу</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleRun = async () => {
    setHasRun(true)
    // Simulate code execution
    const userOutput = code.trim()
    if (userOutput.includes("print") || userOutput.includes("cout") || userOutput.includes("Console.WriteLine")) {
      setOutput(task.expectedOutput)
      setIsCorrect(true)
      await saveProgress()
    } else {
      setOutput("Қате: Код дұрыс жазылмаған")
      setIsCorrect(false)
    }
  }

  const handleReset = () => {
    setCode("")
    setOutput("")
    setIsCorrect(null)
    setShowHint(false)
    setShowSolution(false)
    setHasRun(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container flex items-center justify-between px-4 py-4">
          <Link href={`/courses/${lang}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            {langNames[lang]} тапсырмаларына оралу
          </Link>
          <Badge variant="outline">
            Тапсырма #{taskNum}
          </Badge>
        </div>
      </header>

      <main className="container px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Theory and Task */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    {taskNum}
                  </div>
                  <div>
                    <CardTitle>{task.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Theory */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold">
                    <Code2 className="h-4 w-4 text-primary" />
                    Теория
                  </h3>
                  <div className="rounded-lg bg-muted p-4">
                    <pre className="whitespace-pre-wrap text-sm">{task.theory}</pre>
                  </div>
                </div>

                {/* Example */}
                <div>
                  <h3 className="mb-3 font-semibold">Мысал</h3>
                  <div className="rounded-lg bg-zinc-900 p-4 text-green-400">
                    <pre className="text-sm font-mono">{task.example}</pre>
                  </div>
                </div>

                {/* Task */}
                <div>
                  <h3 className="mb-3 font-semibold">Тапсырма</h3>
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                    <pre className="whitespace-pre-wrap text-sm">{task.task}</pre>
                  </div>
                </div>

                {/* Hint */}
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)}>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    {showHint ? "Кеңесті жасыру" : "Кеңес алу"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={!hasRun}
                    onClick={() => setShowSolution(!showSolution)}
                    title={!hasRun ? "Алдымен кодты жазып, Іске қосу батырмасын басыңыз" : undefined}
                  >
                    {showSolution ? "Жауапты жасыру" : "Жауапты көру"}
                  </Button>
                </div>

                {showHint && (
                  <div className="rounded-lg bg-yellow-500/10 p-4 text-yellow-700 dark:text-yellow-400">
                    <p className="text-sm"><strong>Кеңес:</strong> {task.hint}</p>
                  </div>
                )}

                {showSolution && (
                  <div>
                    <h4 className="mb-2 text-sm font-medium text-muted-foreground">Дұрыс жауап:</h4>
                    <div className="rounded-lg bg-zinc-900 p-4 text-green-400">
                      <pre className="text-sm font-mono">{task.solution}</pre>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: Code Editor and Output */}
          <div className="space-y-6">
            {/* Code Editor */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Код редакторы</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Кодыңызды осында жазыңыз..."
                  className="min-h-[250px] font-mono text-sm bg-zinc-950 text-green-400 placeholder:text-zinc-600"
                />
                <div className="flex gap-3">
                  <Button onClick={handleRun} className="gap-2">
                    <Play className="h-4 w-4" />
                    Іске қосу
                  </Button>
                  <Button variant="outline" onClick={handleReset} className="gap-2">
                    <RotateCcw className="h-4 w-4" />
                    Тазалау
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Output */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Нәтиже</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={cn(
                  "min-h-[100px] rounded-lg p-4 font-mono text-sm",
                  isCorrect === true && "bg-green-500/10 text-green-600 dark:text-green-400",
                  isCorrect === false && "bg-red-500/10 text-red-600 dark:text-red-400",
                  isCorrect === null && "bg-muted text-muted-foreground"
                )}>
                  {output || "Кодты іске қосыңыз..."}
                </div>

                {isCorrect && (
                  <div className="mt-4 flex items-center justify-between rounded-lg bg-green-500/10 p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                      <div>
                        <p className="font-semibold text-green-600 dark:text-green-400">Тамаша!</p>
                        <p className="text-sm text-muted-foreground">Тапсырма орындалды{isSaved ? " және профильге сақталды" : ""}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      <span className="font-bold">+10 XP</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              {taskNum > 1 && (
                <Link href={`/courses/${lang}/task/${taskNum - 1}`}>
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Алдыңғы тапсырма
                  </Button>
                </Link>
              )}
              {tasksData[lang]?.[taskNum + 1] && (
                <Link href={`/courses/${lang}/task/${taskNum + 1}`} className="ml-auto">
                  <Button className="gap-2">
                    Келесі тапсырма
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
