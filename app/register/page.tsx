"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Eye, EyeOff, Check, Code2, Sparkles, Users, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { isSupabaseConfigured, supabase } from "@/lib/supabase"
import { upsertProfile } from "@/lib/db"

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    selectedCourse: "",
    agreeTerms: false,
  })

  const courses = [
    { id: "python", name: "Python", color: "bg-yellow-500", icon: "🐍" },
    { id: "cpp", name: "C++", color: "bg-blue-500", icon: "⚡" },
    { id: "csharp", name: "C#", color: "bg-purple-500", icon: "🎮" },
  ]

  const benefits = [
    { icon: Code2, text: "25+ интерактивті тапсырма" },
    { icon: Sparkles, text: "AI көмекші робот" },
    { icon: Users, text: "Қауымдастыққа қосылу" },
    { icon: Trophy, text: "Сертификат алу мүмкіндігі" },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCourseSelect = (courseId: string) => {
    setFormData((prev) => ({ ...prev, selectedCourse: courseId }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    let userId = "local-user"
    let registeredAt = new Date().toISOString()

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            selectedCourse: "python",
          },
        },
      })

      if (error) {
        alert("Тіркелу қатесі: " + error.message)
        setIsLoading(false)
        return
      }

      userId = data.user?.id || userId
      registeredAt = data.user?.created_at || registeredAt
    }

    const userProfile = {
      id: userId,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      selectedCourse: "python",
      registeredAt,
    }

    await upsertProfile(userProfile)
    setIsLoading(false)
    alert("Сіз тіркелдіңіз! Енді басты беттен аккаунт белгішесін басып жеке кабинетке кіре аласыз.")
    router.push("/")
  }

  const isStep1Valid = formData.firstName && formData.lastName && formData.email && formData.phone
  const isStep2Valid = formData.password && formData.confirmPassword && 
    formData.password === formData.confirmPassword && 
    formData.password.length >= 8 && 
    formData.agreeTerms

  const passwordStrength = () => {
    const { password } = formData
    if (!password) return { strength: 0, text: "", color: "" }
    if (password.length < 6) return { strength: 25, text: "Әлсіз", color: "bg-red-500" }
    if (password.length < 8) return { strength: 50, text: "Орташа", color: "bg-yellow-500" }
    if (password.length < 12 && /[A-Z]/.test(password) && /[0-9]/.test(password)) 
      return { strength: 75, text: "Жақсы", color: "bg-blue-500" }
    if (password.length >= 12 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password))
      return { strength: 100, text: "Өте күшті", color: "bg-green-500" }
    return { strength: 50, text: "Орташа", color: "bg-yellow-500" }
  }

  const strength = passwordStrength()

  return (
    <div className="min-h-screen bg-background">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-8">
        <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-2">
          {/* Left side - Benefits */}
          <div className="hidden flex-col justify-center lg:flex animate-fade-in-left">
            <Link 
              href="/" 
              className="mb-8 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Басты бетке оралу
            </Link>
            
            <h1 className="mb-4 text-4xl font-bold tracking-tight">
              <span className="text-primary">CodeSchool</span>-ға қош келдіңіз
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Бағдарламалау әлеміне алғашқы қадамыңызды жасаңыз. 
              Біздің платформада сіз кәсіби бағдарламашы болуға қажетті барлық білімді аласыз.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 rounded-xl bg-card p-4 shadow-sm border animate-fade-in-up stagger-${index + 1}`}
                  style={{ opacity: 0, animationFillMode: 'forwards' }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-primary/5 p-6 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                &ldquo;CodeSchool арқылы мен 3 айда Python тілін меңгеріп, 
                IT компанияда жұмысқа тұрдым!&rdquo;
              </p>
              <p className="mt-2 font-medium">— Асан Қ., Junior Developer</p>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="flex flex-col justify-center animate-fade-in-right">
            <Card className="border-2 shadow-xl">
              <CardHeader className="space-y-1 pb-4">
                <div className="mb-2 lg:hidden">
                  <Link 
                    href="/" 
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Артқа
                  </Link>
                </div>
                
                {/* Progress steps */}
                <div className="flex items-center justify-center gap-2 pb-4">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                      <div 
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all duration-300 ${
                          step >= s 
                            ? "bg-primary text-primary-foreground" 
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {step > s ? <Check className="h-4 w-4" /> : s}
                      </div>
                      {s < 3 && (
                        <div 
                          className={`mx-2 h-1 w-8 rounded-full transition-all duration-300 ${
                            step > s ? "bg-primary" : "bg-muted"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <CardTitle className="text-center text-2xl">
                  {step === 1 && "Жеке мәліметтер"}
                  {step === 2 && "Құпия сөз"}
                  {step === 3 && "Тіркелу сәтті!"}
                </CardTitle>
                <CardDescription className="text-center">
                  {step === 1 && "Өзіңіз туралы ақпаратты толтырыңыз"}
                  {step === 2 && "Құпия сөз жасап, шарттармен келісіңіз"}
                  {step === 3 && "Сіз CodeSchool қауымдастығына қосылдыңыз!"}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {step === 1 && (
                  <form 
                    onSubmit={(e) => { e.preventDefault(); setStep(2); }} 
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Аты</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="Асан"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="transition-all duration-300 focus:scale-[1.02]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Тегі</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Қасымов"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="transition-all duration-300 focus:scale-[1.02]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="asan@mail.kz"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="transition-all duration-300 focus:scale-[1.02]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Телефон нөмірі</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+7 (777) 123-45-67"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="transition-all duration-300 focus:scale-[1.02]"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full hover-lift"
                      disabled={!isStep1Valid}
                    >
                      Жалғастыру
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                      Аккаунтыңыз бар ма?{" "}
                      <Link href="/login" className="text-primary hover:underline">
                        Кіру
                      </Link>
                    </p>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">Құпия сөз</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleInputChange}
                          required
                          minLength={8}
                          className="pr-10 transition-all duration-300 focus:scale-[1.02]"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      {formData.password && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Құпия сөз күші:</span>
                            <span className={`font-medium ${
                              strength.strength >= 75 ? "text-green-600" : 
                              strength.strength >= 50 ? "text-yellow-600" : "text-red-600"
                            }`}>
                              {strength.text}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                            <div 
                              className={`h-full transition-all duration-500 ${strength.color}`}
                              style={{ width: `${strength.strength}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Құпия сөзді растау</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          required
                          className={`pr-10 transition-all duration-300 focus:scale-[1.02] ${
                            formData.confirmPassword && formData.password !== formData.confirmPassword
                              ? "border-red-500 focus-visible:ring-red-500"
                              : ""
                          }`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                        <p className="text-xs text-red-500">Құпия сөздер сәйкес келмейді</p>
                      )}
                    </div>

                    <div className="flex items-start space-x-3 rounded-lg border p-4">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeTerms}
                        onCheckedChange={(checked) => 
                          setFormData((prev) => ({ ...prev, agreeTerms: checked as boolean }))
                        }
                      />
                      <label htmlFor="terms" className="text-sm leading-relaxed text-muted-foreground">
                        Мен{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          пайдалану шарттарымен
                        </Link>{" "}
                        және{" "}
                        <Link href="/privacy" className="text-primary hover:underline">
                          құпиялылық саясатымен
                        </Link>{" "}
                        келісемін
                      </label>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => setStep(1)}
                      >
                        Артқа
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-1 hover-lift"
                        disabled={!isStep2Valid || isLoading}
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                              <circle 
                                className="opacity-25" 
                                cx="12" cy="12" r="10" 
                                stroke="currentColor" 
                                strokeWidth="4" 
                                fill="none" 
                              />
                              <path 
                                className="opacity-75" 
                                fill="currentColor" 
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" 
                              />
                            </svg>
                            Тіркелуде...
                          </span>
                        ) : (
                          "Тіркелу"
                        )}
                      </Button>
                    </div>
                  </form>
                )}

                {step === 3 && (
                  <div className="space-y-6 text-center animate-scale-in">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                      <Check className="h-10 w-10 text-green-600" />
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold">
                        Құттықтаймыз, {formData.firstName}!
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Сіз {courses.find(c => c.id === formData.selectedCourse)?.name} курсына 
                        сәтті тіркелдіңіз. Оқуды бастауға дайынсыз ба?
                      </p>
                    </div>

                    <div className="rounded-xl bg-muted/50 p-4">
                      <p className="text-sm text-muted-foreground">
                        Растау хаты <strong>{formData.email}</strong> адресіне жіберілді.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Button 
                        className="w-full hover-lift"
                        onClick={() => router.push("/profile")}
                      >
                        Профильге өту
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => router.push(`/courses/${formData.selectedCourse}`)}
                      >
                        Оқуды бастау
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
