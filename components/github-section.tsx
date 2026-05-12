"use client"

import { motion } from "framer-motion"
import { GitCommit, GitPullRequest, Star, Users, Activity } from "lucide-react"
import { useEffect, useState } from "react"

interface GitHubStats {
  publicRepos: number
  followers: number
  following: number
  totalStars: number
  contributions: number
}

const mockStats: GitHubStats = {
  publicRepos: 42,
  followers: 1234,
  following: 89,
  totalStars: 567,
  contributions: 892,
}

const contributionData = Array.from({ length: 52 * 7 }, () => 
  Math.floor(Math.random() * 5)
)

export function GitHubSection() {
  const [stats, setStats] = useState<GitHubStats>(mockStats)
  const [animatedStats, setAnimatedStats] = useState<GitHubStats>({
    publicRepos: 0,
    followers: 0,
    following: 0,
    totalStars: 0,
    contributions: 0,
  })

  useEffect(() => {
    const animateNumber = (target: number, key: keyof GitHubStats) => {
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }
        setAnimatedStats((prev) => ({
          ...prev,
          [key]: Math.floor(current),
        }))
      }, duration / steps)
      
      return () => clearInterval(timer)
    }

    const cleanups = Object.entries(stats).map(([key, value]) => 
      animateNumber(value, key as keyof GitHubStats)
    )

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [stats])

  const statItems = [
    { label: "Repositories", value: animatedStats.publicRepos, icon: GitCommit, color: "text-primary" },
    { label: "Followers", value: animatedStats.followers, icon: Users, color: "text-accent" },
    { label: "Total Stars", value: animatedStats.totalStars, icon: Star, color: "text-neon-green" },
    { label: "Contributions", value: animatedStats.contributions, icon: Activity, color: "text-primary" },
  ]

  return (
    <section id="github" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">GitHub </span>
            <span className="text-neon-green neon-text-cyan">Activity</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A snapshot of my open-source contributions and development activity
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {statItems.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-xl p-6 text-center group"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-1`}>
                {stat.value.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Contribution Graph</h3>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              View on GitHub
            </a>
          </div>
          
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-rows-7 grid-flow-col gap-1">
                {contributionData.map((level, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.001 }}
                    className={`w-3 h-3 rounded-sm ${
                      level === 0
                        ? "bg-secondary/50"
                        : level === 1
                        ? "bg-primary/30"
                        : level === 2
                        ? "bg-primary/50"
                        : level === 3
                        ? "bg-primary/70"
                        : "bg-primary neon-glow-cyan"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 mt-4 text-sm text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${
                  level === 0
                    ? "bg-secondary/50"
                    : level === 1
                    ? "bg-primary/30"
                    : level === 2
                    ? "bg-primary/50"
                    : level === 3
                    ? "bg-primary/70"
                    : "bg-primary"
                }`}
              />
            ))}
            <span>More</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
