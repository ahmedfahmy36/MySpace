"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  opacity: number;
}

export function StarBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const warpRef = useRef({ radial: 0, scroll: 0, lastY: 0, hyperspace: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const starColors = ["#f0eee9", "#f0eee9", "#f0eee9", "#c8dbf8", "#f3d8a3"];
    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      const count = Math.min(Math.floor((width * height) / 4800), 280);
      for (let i = 0; i < count; i++) {
        const mag = Math.pow(Math.random(), 2.2);
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.5 + mag * 3.2,
          radius: 0.45 + mag * 1.15,
          baseAlpha: 0.18 + mag * 0.72,
          twinkleSpeed: 0.008 + Math.random() * 0.015,
          twinklePhase: Math.random() * Math.PI * 2,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }
    };

    resizeCanvas();
    initStars();
    warpRef.current.lastY = window.scrollY;

    const handleResize = () => {
      resizeCanvas();
      initStars();
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / width - 0.5) * 22;
      mouseRef.current.targetY = (e.clientY / height - 0.5) * 22;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - warpRef.current.lastY;
      warpRef.current.lastY = currentY;
      warpRef.current.scroll = Math.max(
        -28,
        Math.min(28, warpRef.current.scroll + delta * 0.14)
      );
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Triggered when diving into or returning from a planet, or on Star Wars hyperspace jump
    const handleWarpEvent = (e: Event) => {
      const custom = e as CustomEvent<{ direction?: "in" | "out"; hyperspace?: boolean }>;
      const dir = custom.detail?.direction === "out" ? -1 : 1;
      warpRef.current.hyperspace = Boolean(custom.detail?.hyperspace);
      warpRef.current.radial = dir * (custom.detail?.hyperspace ? 2.1 : 1.0);
    };
    window.addEventListener("space-warp", handleWarpEvent);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = !document.hidden;

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Occasional subtle distant shooting stars
    const meteors: ShootingStar[] = [];
    let lastMeteor = performance.now();
    let nextMeteorDelay = 6500 + Math.random() * 7500;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      warpRef.current.scroll *= 0.88;
      if (Math.abs(warpRef.current.scroll) < 0.04) warpRef.current.scroll = 0;

      warpRef.current.radial *= warpRef.current.hyperspace ? 0.94 : 0.91;
      if (Math.abs(warpRef.current.radial) < 0.01) {
        warpRef.current.radial = 0;
        warpRef.current.hyperspace = false;
      }

      const radialWarp = warpRef.current.radial;
      const scrollWarp = warpRef.current.scroll;
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.twinklePhase += s.twinkleSpeed;

        // Radial hyperspace push during planet dive
        if (radialWarp !== 0) {
          const dx = s.x - cx;
          const dy = s.y - cy;
          s.x += dx * radialWarp * 0.045 * (s.z * 0.45);
          s.y += dy * radialWarp * 0.045 * (s.z * 0.45);
          if (s.x < -30 || s.x > width + 30 || s.y < -30 || s.y > height + 30) {
            // Respawn near center when warping forward, or near edges when warping out
            if (radialWarp > 0) {
              s.x = cx + (Math.random() - 0.5) * width * 0.35;
              s.y = cy + (Math.random() - 0.5) * height * 0.35;
            } else {
              s.x = Math.random() * width;
              s.y = Math.random() * height;
            }
          }
        } else if (scrollWarp !== 0) {
          s.y -= scrollWarp * s.z * 0.06;
          if (s.y < -16) s.y = height + 16;
          else if (s.y > height + 16) s.y = -16;
        }

        const px = s.x + (mouseRef.current.x * s.z) / 3.8;
        const py = s.y + (mouseRef.current.y * s.z) / 3.8;
        const alpha = Math.max(
          0.1,
          Math.min(0.95, s.baseAlpha + Math.sin(s.twinklePhase) * 0.14)
        );

        if (Math.abs(radialWarp) > 0.08) {
          const dx = px - cx;
          const dy = py - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const maxLen = warpRef.current.hyperspace ? 150 : 60;
          const len = Math.min(maxLen, Math.abs(radialWarp) * (dist * 0.22 + 12) * (s.z * 0.4));
          const ux = dx / dist;
          const uy = dy / dist;

          ctx.beginPath();
          ctx.strokeStyle = warpRef.current.hyperspace ? "#93c5fd" : s.color;
          ctx.globalAlpha = Math.min(1, alpha + (warpRef.current.hyperspace ? 0.35 : 0.2));
          ctx.lineWidth = s.radius * (warpRef.current.hyperspace ? 1.55 : 1.15);
          ctx.lineCap = "round";
          ctx.moveTo(px, py);
          ctx.lineTo(px - ux * len * Math.sign(radialWarp), py - uy * len * Math.sign(radialWarp));
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(px, py, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Occasional distant shooting star
      const now = performance.now();
      if (now - lastMeteor > nextMeteorDelay) {
        const angle = Math.PI / 5 + (Math.random() - 0.5) * 0.25;
        const speed = 11 + Math.random() * 6;
        meteors.push({
          x: Math.random() * width * 0.75 + width * 0.08,
          y: Math.random() * height * 0.35,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          length: 65 + Math.random() * 65,
          opacity: 0.85,
        });
        lastMeteor = now;
        nextMeteorDelay = 7500 + Math.random() * 9500;
      }

      for (let m = meteors.length - 1; m >= 0; m--) {
        const met = meteors[m];
        met.x += met.vx;
        met.y += met.vy;
        met.opacity -= 0.016;
        if (met.opacity <= 0 || met.x > width + 120 || met.y > height + 120) {
          meteors.splice(m, 1);
          continue;
        }
        const spd = Math.hypot(met.vx, met.vy) || 1;
        const tx = met.x - (met.vx / spd) * met.length;
        const ty = met.y - (met.vy / spd) * met.length;
        const grad = ctx.createLinearGradient(tx, ty, met.x, met.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.7, `rgba(226, 180, 107, ${met.opacity * 0.45})`);
        grad.addColorStop(1, `rgba(240, 238, 233, ${met.opacity})`);
        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.15;
        ctx.lineCap = "round";
        ctx.moveTo(tx, ty);
        ctx.lineTo(met.x, met.y);
        ctx.stroke();
      }

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("space-warp", handleWarpEvent);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 18% 18%, rgba(122, 162, 247, 0.065), transparent 70%), radial-gradient(ellipse 55% 45% at 84% 82%, rgba(226, 180, 107, 0.055), transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(4,6,12,0.72)_100%)]" />
    </div>
  );
}
