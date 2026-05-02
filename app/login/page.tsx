"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Eye, EyeOff, Code2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { isSupabaseConfigured, supabase } from "@/lib/supabase"
import { isCurrentUserAdmin, loadProfile, saveProfileLocal } from "@/lib/db"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (!isSupabaseConfigured) {
      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@codeschool.kz"
      const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin12345"

      if (formData.email === adminEmail && formData.password === adminPassword) {
        localStorage.setItem("adminSession", "true")
        setIsLoading(false)
        router.push("/admin")
        return
      }

      const profile = {
        id: "local-user",
        firstName: "Студент",
        lastName: "",
        email: formData.email,
        phone: "",
        selectedCourse: "python",
        registeredAt: new Date().toISOString(),
      }
      saveProfileLocal(profile)
      setIsLoading(false)
      alert("Сіз кірдіңіз! Басты беттен аккаунт белгішесін басып жеке кабинетке өте аласыз.")
      router.push("/")
      return
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    })

    if (error) {
      alert("Кіру қатесі: " + error.message)
      setIsLoading(false)
      return
    }

    const admin = await isCurrentUserAdmin()

    if (admin) {
      setIsLoading(false)
      router.push("/admin")
      return
    }

    await loadProfile()
    setIsLoading(false)
    alert("Сіз кірдіңіз! Басты беттен аккаунт белгішесін басып жеке кабинетке өте аласыз.")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-8">
        <div className="w-full max-w-md animate-fade-in-up">
          <Card className="border-2 shadow-xl">
            <CardHeader className="space-y-4 pb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Басты бетке оралу
              </Link>
              
              <div className="flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-lg">
                  <Code2 className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>

              <div className="text-center">
                <CardTitle className="text-2xl">Қайта қош келдіңіз!</CardTitle>
                <CardDescription className="mt-2">
                  Аккаунтыңызға кіру үшін мәліметтеріңізді енгізіңіз
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Құпия сөз</Label>
                    <Link 
                      href="/forgot-password" 
                      className="text-xs text-primary hover:underline"
                    >
                      Ұмыттыңыз ба?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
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
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, rememberMe: checked as boolean }))
                    }
                  />
                  <label
                    htmlFor="rememberMe"
                    className="text-sm text-muted-foreground cursor-pointer"
                  >
                    Мені есте сақтау
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full hover-lift"
                  disabled={isLoading || !formData.email || !formData.password}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Кіруде...
                    </span>
                  ) : (
                    "Кіру"
                  )}
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">немесе</span>
                  </div>
                </div>

                <div className="grid gap-3">
                  <Button variant="outline" type="button" className="w-full gap-2 hover-lift">
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google арқылы кіру
                  </Button>
                </div>

                <p className="mt-6 text-center text-sm text-muted-foreground">
                  Аккаунтыңыз жоқ па?{" "}
                  <Link href="/register" className="text-primary font-medium hover:underline">
                    Тіркелу
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Кіру арқылы сіз біздің{" "}
            <Link href="/terms" className="underline hover:text-foreground">
              пайдалану шарттарымызбен
            </Link>{" "}
            келісесіз.
          </p>
        </div>
      </div>
    </div>
  )
}
