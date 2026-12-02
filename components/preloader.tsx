"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const orbits = [
  { radius: 46, size: 5, duration: 5.5, angle: 30, color: "#f0eee9" },
  { radius: 82, size: 7, duration: 8.5, angle: 145, color: "#7aa2f7" },
  { radius: 122, size: 7.5, duration: 12, angle: 255, color: "#e2b46b" },
  { radius: 164, size: 9, duration: 16, angle: 40, color: "#e2b46b", ringed: true },
]

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onComplete])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 200)
          return 100
        }
        return Math.min(100, prev + 5)
      })
    }, 28)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-[#06080f] flex flex-col justify-between p-6 sm:p-10 overflow-hidden select-none"
        exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      >
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground z-20">
          <span className="text-foreground/90">Ahmed Fahmy</span>
          <button
            onClick={onComplete}
            className="px-3 py-1 rounded-full border border-white/15 hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            Skip [ESC]
          </button>
        </div>

        <div className="relative flex items-center justify-center my-auto">
          <div className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
            <div
              className="w-5 h-5 rounded-full"
              style={{
                background: "radial-gradient(circle at 35% 35%, #f8efd9, #e2b46b 65%, #7d5824)",
                boxShadow: "0 0 28px rgba(226,180,107,0.45)",
              }}
            />

            {orbits.map((orbit, idx) => {
              const diameter = orbit.radius * 2
              return (
                <div key={idx} className="absolute left-1/2 top-1/2 pointer-events-none">
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]"
                    style={{ width: diameter, height: diameter }}
                  />
                  <motion.div
                    className="absolute"
                    style={{
                      width: diameter,
                      height: diameter,
                      left: -orbit.radius,
                      top: -orbit.radius,
                    }}
                    initial={{ rotate: orbit.angle }}
                    animate={{ rotate: orbit.angle + 360 }}
                    transition={{
                      duration: orbit.duration,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  >
                    <div
                      className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
                      style={{
                        width: orbit.size,
                        height: orbit.size,
                        backgroundColor: orbit.color,
                      }}
                    >
                      {orbit.ringed && (
                        <span className="absolute w-[220%] h-[42%] rounded-full border border-primary/65 -rotate-12" />
                      )}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="z-20 max-w-md w-full mx-auto space-y-2.5">
          <div className="w-full h-px bg-white/10 overflow-hidden">
            <div
              className="h-full bg-primary transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            <span>30.04°N · 31.24°E</span>
            <span className="text-foreground tabular-nums">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
