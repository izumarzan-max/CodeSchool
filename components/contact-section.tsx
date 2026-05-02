"use client"

import { useState } from "react"
import { Send, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = () => {
    const phone = "7783244107"
    const text = `Сәлем! Менің атым: ${name}. ${message}`
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#854627]/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#B28753]/10 blur-3xl" />
      </div>

      <div className="container px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#7B7458]/10 border border-[#7B7458]/20 px-5 py-2 mb-6">
            <MessageCircle className="h-4 w-4 text-[#7B7458]" />
            <span className="text-sm font-semibold text-[#7B7458]">Бізбен байланысыңыз</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground">
            Сұрақтарыңыз <span className="text-[#854627]">бар ма?</span>
          </h2>
          <p className="mb-12 text-lg text-muted-foreground max-w-xl mx-auto">
            Бізге хабарлама жіберіңіз, біз WhatsApp арқылы тез арада жауап береміз!
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <Card className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] shadow-xl bg-card">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7B7458]">
                <MessageCircle className="h-8 w-8 text-[#F2E1D0]" />
              </div>
              <CardTitle className="text-xl text-foreground">Пікір қалдыру</CardTitle>
              <CardDescription className="text-muted-foreground">
                Бізге хабарлама жіберіңіз, біз WhatsApp-та жауап береміз
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">Атыңыз</Label>
                <Input
                  id="name"
                  placeholder="Мысалы: Арман"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] focus:border-[#854627] bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground font-medium">Пікіріңіз</Label>
                <Textarea
                  id="message"
                  placeholder="Хабарламаңызды осында жазыңыз..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-2 border-[#D4C7B4] dark:border-[#4A4A3E] focus:border-[#854627] bg-background resize-none"
                />
              </div>
              <Button
                className="w-full gap-2 bg-[#7B7458] hover:bg-[#6A6449] text-[#F2E1D0] font-semibold py-6 text-base shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={handleSubmit}
                disabled={!name || !message}
              >
                <Send className="h-4 w-4" />
                WhatsApp-қа жіберу
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
