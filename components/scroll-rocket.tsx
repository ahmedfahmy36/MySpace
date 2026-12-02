"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"
import { motion } from "framer-motion"

interface PlasmaParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  color: string
}

function lerpAngle(current: number, target: number, t: number): number {
  let diff = (target - current) % 360
  if (diff < -180) diff += 360
  if (diff > 180) diff -= 360
  return current + diff * t
}

export function ScrollRocket() {
  const [isInitialized, setIsInitialized] = useState(false)
  const [showHint, setShowHint] = useState(true)

  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const flameRef = useRef<SVGGElement | null>(null)

  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    rotation: 0,
    targetRotation: 0,
    isDragging: false,
    dragTargetX: 0,
    dragTargetY: 0,
  })

  const keysPressed = useRef<Set<string>>(new Set())
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const particlesRef = useRef<PlasmaParticle[]>([])

  useEffect(() => {
    const isMobile = window.innerWidth < 640
    physicsRef.current.x = window.innerWidth - (isMobile ? 46 : 68)
    physicsRef.current.y = window.innerHeight * 0.78
    setIsInitialized(true)

    const timeout = setTimeout(() => setShowHint(false), 4500)
    return () => clearTimeout(timeout)
  }, [])

  const emitPlasma = useCallback(
    (posX: number, posY: number, currentRotation: number, intensity: number) => {
      const rad = ((currentRotation + 90) * Math.PI) / 180
      const nozzleDistance = 22
      const nozzleX = posX - Math.cos(rad) * nozzleDistance
      const nozzleY = posY - Math.sin(rad) * nozzleDistance

      const colors = ["#e2b46b", "#f0eee9", "#7aa2f7"]
      const count = Math.min(Math.floor(1 + intensity * 2), 4)

      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 0.5
        const ejectSpeed = Math.random() * 3.5 + 2.5 + intensity * 1.8
        const particleRad = rad + Math.PI + spread

        particlesRef.current.push({
          x: nozzleX,
          y: nozzleY,
          vx: Math.cos(particleRad) * ejectSpeed,
          vy: Math.sin(particleRad) * ejectSpeed,
          size: Math.random() * 2.5 + 1.4,
          alpha: 0.9,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    },
    []
  )

  // Single unified 60fps loop using direct GPU transforms (ZERO React setState per frame!)
  useEffect(() => {
    if (!isInitialized) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    let width = window.innerWidth
    let height = window.innerHeight
    if (canvas) {
      canvas.width = width
      canvas.height = height
    }

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      if (canvas) {
        canvas.width = width
        canvas.height = height
      }
      const p = physicsRef.current
      if (p.x > width - 36) p.x = Math.max(36, width - 50)
      if (p.y > height - 50) p.y = Math.min(height - 50, height * 0.78)
    }
    window.addEventListener("resize", handleResize)

    let lastTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const p = physicsRef.current
      const keys = keysPressed.current

      let ax = 0
      let ay = 0
      const thrustPower = 28
      const drag = 0.91
      const maxSpeed = 12

      if (keys.has("ArrowUp") || keys.has("w") || keys.has("W")) ay -= thrustPower
      if (keys.has("ArrowDown") || keys.has("s") || keys.has("S")) ay += thrustPower
      if (keys.has("ArrowLeft") || keys.has("a") || keys.has("A")) ax -= thrustPower
      if (keys.has("ArrowRight") || keys.has("d") || keys.has("D")) ax += thrustPower

      if (p.isDragging) {
        ax += (p.dragTargetX - p.x) * 6.5
        ay += (p.dragTargetY - p.y) * 6.5
      }

      p.vx = (p.vx + ax * dt) * drag
      p.vy = (p.vy + ay * dt) * drag

      const speed = Math.hypot(p.vx, p.vy)
      if (speed > maxSpeed) {
        p.vx = (p.vx / speed) * maxSpeed
        p.vy = (p.vy / speed) * maxSpeed
      }

      p.x += p.vx
      p.y += p.vy

      const pad = 34
      if (p.x < pad) {
        p.x = pad
        p.vx = -p.vx * 0.4
      } else if (p.x > width - pad) {
        p.x = width - pad
        p.vx = -p.vx * 0.4
      }
      if (p.y < pad) {
        p.y = pad
        p.vy = -p.vy * 0.4
      } else if (p.y > height - pad) {
        p.y = height - pad
        p.vy = -p.vy * 0.4
      }

      const isMoving = speed > 0.4
      const isThrusting = (ax !== 0 || ay !== 0 || p.isDragging) && isMoving

      if (isMoving) {
        p.targetRotation = Math.atan2(p.vy, p.vx) * (180 / Math.PI) + 90
        p.rotation = lerpAngle(p.rotation, p.targetRotation, 0.16)
        emitPlasma(p.x, p.y, p.rotation, speed / maxSpeed)
      } else {
        const idleWobble = Math.sin(now * 0.0025) * 1.4
        p.rotation = lerpAngle(p.rotation, p.targetRotation + idleWobble, 0.08)
      }

      const idleFloatY = isMoving ? 0 : Math.sin(now * 0.0022) * 3

      // Direct GPU transform update — zero React reconciliation!
      if (buttonRef.current) {
        buttonRef.current.style.transform = `translate3d(${p.x}px, ${p.y + idleFloatY}px, 0) translate(-50%, -50%) rotate(${p.rotation}deg)`
      }
      if (flameRef.current) {
        const sy = isThrusting ? 1.35 + (speed / maxSpeed) * 0.7 : 0.8
        const sx = isThrusting ? 1.05 : 0.85
        flameRef.current.style.transform = `scale(${sx}, ${sy})`
      }

      // Draw plasma particles only when any exist
      const particles = particlesRef.current
      if (ctx && canvas) {
        if (particles.length > 0) {
          ctx.clearRect(0, 0, width, height)
          for (let i = particles.length - 1; i >= 0; i--) {
            const pt = particles[i]
            pt.x += pt.vx
            pt.y += pt.vy
            pt.alpha -= 0.028
            pt.size *= 0.95
            if (pt.alpha <= 0 || pt.size <= 0.3) {
              particles.splice(i, 1)
              continue
            }
            ctx.beginPath()
            ctx.fillStyle = pt.color
            ctx.globalAlpha = pt.alpha
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2)
            ctx.fill()
          }
          ctx.globalAlpha = 1
        } else {
          ctx.clearRect(0, 0, width, height)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", handleResize)
    }
  }, [isInitialized, emitPlasma])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "W", "A", "S", "D"].includes(e.key)) {
        e.preventDefault()
        keysPressed.current.add(e.key)
        setShowHint(false)
      }
    }
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key)
    }
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    physicsRef.current.isDragging = true
    physicsRef.current.dragTargetX = e.touches[0].clientX
    physicsRef.current.dragTargetY = e.touches[0].clientY
    setShowHint(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!physicsRef.current.isDragging) return
    physicsRef.current.dragTargetX = e.touches[0].clientX
    physicsRef.current.dragTargetY = e.touches[0].clientY
  }

  const handleTouchEnd = () => {
    physicsRef.current.isDragging = false
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    physicsRef.current.isDragging = true
    physicsRef.current.dragTargetX = e.clientX
    physicsRef.current.dragTargetY = e.clientY
    setShowHint(false)

    const onMouseMove = (moveEvent: MouseEvent) => {
      physicsRef.current.dragTargetX = moveEvent.clientX
      physicsRef.current.dragTargetY = moveEvent.clientY
    }
    const onMouseUp = () => {
      physicsRef.current.isDragging = false
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseup", onMouseUp)
    }
    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mouseup", onMouseUp)
  }

  const scrollToTop = () => {
    if (physicsRef.current.isDragging && Math.hypot(physicsRef.current.vx, physicsRef.current.vy) > 1.5) {
      return
    }
    physicsRef.current.vy = -10
    physicsRef.current.targetRotation = 0
    emitPlasma(physicsRef.current.x, physicsRef.current.y, 0, 2)
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.3 })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  if (!isInitialized) return null

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-40" />

      {showHint && (
        <motion.div
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#0c101b]/90 backdrop-blur-md border border-white/[0.1] rounded-full px-4 py-1.5 text-[11px] font-mono shadow-xl pointer-events-none"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <span className="text-muted-foreground hidden sm:inline">Fly spacecraft with </span>
          <kbd className="px-1.5 py-0.5 bg-white/[0.06] border border-white/10 rounded text-[10px] mx-0.5 hidden sm:inline-block text-foreground/90">WASD</kbd>
          <span className="text-muted-foreground hidden sm:inline"> or drag · click to return top</span>
          <span className="text-muted-foreground sm:hidden">Drag spacecraft to fly</span>
        </motion.div>
      )}

      <button
        ref={buttonRef}
        onClick={scrollToTop}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        data-cursor="FLY / TOP"
        className="fixed top-0 left-0 z-40 cursor-grab active:cursor-grabbing group touch-none select-none focus:outline-none will-change-transform"
        aria-label="Drag to fly spacecraft or click to return to top"
      >
        <svg
          className="w-10 h-14 sm:w-11 sm:h-15 drop-shadow-[0_6px_16px_rgba(0,0,0,0.85)]"
          viewBox="0 0 40 60"
          fill="none"
        >
          <path
            d="M20 4 L28 24 L26 35 L20 32.5 L14 35 L12 24 Z"
            fill="url(#scrollRocketBody)"
            stroke="#e2b46b"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <ellipse cx="20" cy="17" rx="3.5" ry="4.5" fill="#06080f" stroke="#e2b46b" strokeWidth="1" />
          <ellipse cx="19.3" cy="16" rx="1.4" ry="2" fill="#f0eee9" opacity="0.6" />
          <path d="M12 24 L5 37 L12.5 33 Z" fill="#131929" stroke="#e2b46b" strokeOpacity="0.5" strokeWidth="0.8" />
          <path d="M28 24 L35 37 L27.5 33 Z" fill="#131929" stroke="#e2b46b" strokeOpacity="0.5" strokeWidth="0.8" />

          <g ref={flameRef} style={{ transformOrigin: "20px 35px" }}>
            <path d="M15 35 L20 53 L25 35" fill="url(#scrollFlame)" opacity="0.88" />
            <path d="M17.5 35 L20 45 L22.5 35" fill="#f0eee9" opacity="0.9" />
          </g>

          <defs>
            <linearGradient id="scrollRocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0eee9" />
              <stop offset="55%" stopColor="#64708a" />
              <stop offset="100%" stopColor="#121826" />
            </linearGradient>
            <linearGradient id="scrollFlame" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f0eee9" />
              <stop offset="45%" stopColor="#e2b46b" />
              <stop offset="100%" stopColor="#7aa2f7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </button>
    </>
  )
}
