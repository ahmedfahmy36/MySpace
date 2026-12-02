"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export function CosmicCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const visibleRef = useRef(false);
  const labelRef = useRef<string | null>(null);
  const interactiveRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 30, stiffness: 420, mass: 0.22 });
  const springY = useSpring(cursorY, { damping: 30, stiffness: 420, mass: 0.22 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = labelEl ? labelEl.getAttribute("data-cursor") : null;
      const nextInteractive = Boolean(
        nextLabel ||
          target.closest("a, button, [role='button'], input, textarea") ||
          target.classList.contains("cursor-pointer")
      );

      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
      if (nextInteractive !== interactiveRef.current) {
        interactiveRef.current = nextInteractive;
        setIsInteractive(nextInteractive);
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      labelRef.current = null;
      interactiveRef.current = false;
      setVisible(false);
      setCursorLabel(null);
      setIsInteractive(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[70] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <AnimatePresence mode="wait">
          {cursorLabel ? (
            <motion.div
              key={cursorLabel}
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.72, opacity: 0 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shadow-[0_8px_24px_rgba(226,180,107,0.3)]"
            >
              {cursorLabel}
            </motion.div>
          ) : (
            <motion.div
              key="reticle"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: isInteractive ? 1.4 : 1,
                opacity: isInteractive ? 0.9 : 0.42,
              }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className={`relative w-7 h-7 rounded-full border transition-colors duration-200 ${
                isInteractive ? "border-primary" : "border-foreground/35"
              }`}
            >
              <span
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full ${
                  isInteractive ? "bg-primary" : "bg-foreground/60"
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
