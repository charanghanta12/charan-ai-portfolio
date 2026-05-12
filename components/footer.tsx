"use client"

import { motion } from "framer-motion"
import { Terminal, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <Terminal className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg text-foreground">
              CHARAN<span className="text-primary">.DEV</span>
            </span>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-muted-foreground"
          >
            <p className="flex items-center gap-1 justify-center">
              Built with <Heart className="w-4 h-4 text-accent" /> and lots of{" "}
              <span className="text-primary">{"<code />"}</span>
            </p>
            <p className="mt-1">
              &copy; {currentYear} G Charan Vamsi Sai Krishna. All rights reserved.
            </p>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-sm"
          >
            <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
            <span className="text-muted-foreground">Available for hire</span>
          </motion.div>
        </div>

        {/* Tech stack badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-border/50"
        >
          <p className="text-center text-xs text-muted-foreground">
            Powered by Next.js, Tailwind CSS, Framer Motion & AI
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
