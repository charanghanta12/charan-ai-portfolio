"use client"

import { motion } from "framer-motion"
import { 
  Code2, 
  Database, 
  Brain, 
  Cloud, 
  Cpu, 
  Globe,
  Server,
  Smartphone,
  Terminal,
  GitBranch
} from "lucide-react"

const skills = [
  { name: "React/Next.js", icon: Code2, level: 95, color: "cyan" },
  { name: "TypeScript", icon: Terminal, level: 90, color: "cyan" },
  { name: "Python", icon: Code2, level: 88, color: "magenta" },
  { name: "Node.js", icon: Server, level: 85, color: "cyan" },
  { name: "AI/ML", icon: Brain, level: 82, color: "magenta" },
  { name: "PostgreSQL", icon: Database, level: 85, color: "cyan" },
  { name: "MongoDB", icon: Database, level: 80, color: "magenta" },
  { name: "AWS/Cloud", icon: Cloud, level: 78, color: "cyan" },
  { name: "Docker", icon: Cpu, level: 75, color: "magenta" },
  { name: "GraphQL", icon: Globe, level: 72, color: "cyan" },
  { name: "React Native", icon: Smartphone, level: 70, color: "magenta" },
  { name: "Git", icon: GitBranch, level: 92, color: "cyan" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Tech </span>
            <span className="text-primary neon-text-cyan">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of technologies I wield to build powerful applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-xl p-6 group cursor-pointer relative overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div 
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity ${
                  skill.color === "cyan" ? "bg-primary" : "bg-accent"
                }`}
              />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <skill.icon 
                    className={`w-8 h-8 ${
                      skill.color === "cyan" ? "text-primary" : "text-accent"
                    }`}
                  />
                  <span className="text-sm font-mono text-muted-foreground">
                    {skill.level}%
                  </span>
                </div>
                
                <h3 className="font-semibold text-foreground mb-3">{skill.name}</h3>
                
                {/* Progress bar */}
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className={`h-full rounded-full ${
                      skill.color === "cyan" 
                        ? "bg-primary neon-glow-cyan" 
                        : "bg-accent neon-glow-magenta"
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating tech icons decoration */}
        <div className="absolute top-1/2 left-4 opacity-10 float">
          <Code2 className="w-24 h-24 text-primary" />
        </div>
        <div className="absolute bottom-1/4 right-4 opacity-10 float" style={{ animationDelay: "2s" }}>
          <Brain className="w-20 h-20 text-accent" />
        </div>
      </div>
    </section>
  )
}
