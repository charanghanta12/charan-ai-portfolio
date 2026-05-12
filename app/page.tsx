import { ParticleBackground } from "@/components/particle-background"
import { Navigation } from "@/components/navigation"
import { TerminalHero } from "@/components/terminal-hero"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { GitHubSection } from "@/components/github-section"
import { ContactSection } from "@/components/contact-section"
import { AIChatbot } from "@/components/ai-chatbot"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background cyber-grid">
      {/* Animated particle background */}
      <ParticleBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section with Terminal */}
      <TerminalHero />
      
      {/* Skills Section */}
      <SkillsSection />
      
      {/* Projects Section */}
      <ProjectsSection />
      
      {/* GitHub Activity Section */}
      <GitHubSection />
      
      {/* Contact Section */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
      
      {/* AI Chatbot */}
      <AIChatbot />
    </main>
  )
}
