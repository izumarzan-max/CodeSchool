import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CoursesSection } from "@/components/courses-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { RobotAssistant } from "@/components/robot-assistant"
import { VisitTracker } from "@/components/visit-tracker"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* 👇 КІРУДІ ЖАЗАТЫН ЛОГИКА */}
      <VisitTracker />

      <Header />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CoursesSection />
        <ContactSection />
      </main>

      <Footer />
      <RobotAssistant />
    </div>
  )
}