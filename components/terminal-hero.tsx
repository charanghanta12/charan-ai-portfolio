"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"

const commands = [
  { cmd: "whoami", output: "G Charan Vamsi Sai Krishna" },
  { cmd: "cat skills.txt", output: "Full-Stack Development | AI/ML | Cloud Architecture" },
  { cmd: "ls projects/", output: "ai-chatbot/  web-apps/  ml-models/  open-source/" },
  { cmd: "./init_portfolio.sh", output: "Initializing cyberpunk interface... [OK]" },
]

export function TerminalHero() {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [showOutput, setShowOutput] = useState(false)
  const [completedLines, setCompletedLines] = useState<number[]>([])
  const terminalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (currentLine >= commands.length) return

    const command = commands[currentLine]
    
    if (!showOutput && currentChar < command.cmd.length) {
      const timeout = setTimeout(() => {
        setCurrentChar((prev) => prev + 1)
      }, 50 + Math.random() * 30)
      return () => clearTimeout(timeout)
    }

    if (!showOutput && currentChar >= command.cmd.length) {
      const timeout = setTimeout(() => {
        setShowOutput(true)
      }, 300)
      return () => clearTimeout(timeout)
    }

    if (showOutput) {
      const timeout = setTimeout(() => {
        setCompletedLines((prev) => [...prev, currentLine])
        setCurrentLine((prev) => prev + 1)
        setCurrentChar(0)
        setShowOutput(false)
      }, 800)
      return () => clearTimeout(timeout)
    }
  }, [currentChar, currentLine, showOutput])

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 py-20">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass rounded-xl overflow-hidden border border-border"
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-muted-foreground text-sm font-mono ml-4">
              portfolio@cyberpunk:~
            </span>
          </div>

          {/* Terminal Body */}
          <div ref={terminalRef} className="p-6 font-mono text-sm md:text-base min-h-[300px]">
            {/* Completed lines */}
            {completedLines.map((lineIndex) => (
              <div key={lineIndex} className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span className="text-foreground">{commands[lineIndex].cmd}</span>
                </div>
                <div className="text-neon-green ml-4 mt-1">{commands[lineIndex].output}</div>
              </div>
            ))}

            {/* Current line */}
            {currentLine < commands.length && (
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span className="text-foreground">
                    {commands[currentLine].cmd.slice(0, currentChar)}
                    {!showOutput && (
                      <span className="terminal-cursor bg-primary inline-block w-2 h-5 ml-0.5" />
                    )}
                  </span>
                </div>
                {showOutput && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-neon-green ml-4 mt-1"
                  >
                    {commands[currentLine].output}
                  </motion.div>
                )}
              </div>
            )}

            {/* Show intro after terminal animation */}
            {currentLine >= commands.length && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 space-y-6"
              >
                <div className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span className="text-foreground">cat welcome.md</span>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-4">
                  <h1 className="text-3xl md:text-5xl font-bold">
                    <span className="text-foreground">Hello, I&apos;m </span>
                    <span className="neon-text-cyan text-primary">Charan</span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    A passionate developer building the future with AI, full-stack expertise, 
                    and a love for cutting-edge technology.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-4">
                    <motion.a
                      href="#projects"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold neon-glow-cyan"
                    >
                      View Projects
                    </motion.a>
                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      Contact Me
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        {currentLine >= commands.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center mt-12"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-muted-foreground"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
