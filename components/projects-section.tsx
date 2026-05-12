"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, Star, GitFork } from "lucide-react"

const projects = [
  {
    title: "AI Code Assistant",
    description: "An intelligent code completion tool powered by LLMs, featuring context-aware suggestions and multi-language support.",
    tags: ["Python", "LangChain", "FastAPI", "React"],
    github: "https://github.com",
    live: "https://demo.com",
    stats: { stars: 234, forks: 45 },
    gradient: "from-primary to-neon-blue",
  },
  {
    title: "Neural Network Visualizer",
    description: "Interactive 3D visualization of neural networks, allowing real-time manipulation and training observation.",
    tags: ["Three.js", "TensorFlow.js", "Next.js"],
    github: "https://github.com",
    live: "https://demo.com",
    stats: { stars: 189, forks: 32 },
    gradient: "from-accent to-neon-magenta",
  },
  {
    title: "Cloud DevOps Platform",
    description: "Automated CI/CD pipeline management with Kubernetes orchestration and real-time monitoring dashboards.",
    tags: ["Go", "Kubernetes", "Docker", "Prometheus"],
    github: "https://github.com",
    stats: { stars: 156, forks: 28 },
    gradient: "from-neon-green to-primary",
  },
  {
    title: "Real-time Chat System",
    description: "Scalable messaging platform with WebSocket connections, end-to-end encryption, and AI-powered moderation.",
    tags: ["Node.js", "Socket.io", "Redis", "PostgreSQL"],
    github: "https://github.com",
    live: "https://demo.com",
    stats: { stars: 312, forks: 67 },
    gradient: "from-neon-blue to-accent",
  },
  {
    title: "ML Model Marketplace",
    description: "Platform for sharing and deploying machine learning models with automated performance benchmarking.",
    tags: ["Python", "FastAPI", "MongoDB", "Docker"],
    github: "https://github.com",
    stats: { stars: 98, forks: 19 },
    gradient: "from-primary to-neon-green",
  },
  {
    title: "Smart Home Dashboard",
    description: "IoT control center with voice commands, automation rules, and energy consumption analytics.",
    tags: ["React", "Node.js", "MQTT", "InfluxDB"],
    github: "https://github.com",
    live: "https://demo.com",
    stats: { stars: 145, forks: 31 },
    gradient: "from-accent to-primary",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">Featured </span>
            <span className="text-accent neon-text-magenta">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work spanning AI, full-stack development, and cloud infrastructure
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Holographic border effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-xl opacity-30 group-hover:opacity-60 blur-sm transition-all duration-300`} />
              
              <div className="relative glass rounded-xl p-6 h-full flex flex-col">
                {/* Header with gradient line */}
                <div className={`h-1 w-16 bg-gradient-to-r ${project.gradient} rounded-full mb-4`} />
                
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground rounded border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats and Links */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {project.stats.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {project.stats.forks}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 rounded-lg bg-secondary/50 text-foreground hover:text-primary transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 rounded-lg bg-secondary/50 text-foreground hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
