"use client";

import { motion } from "framer-motion";

export function BlackHole({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center select-none pointer-events-none w-full max-w-[min(90vw,460px)] aspect-square ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ scale: [0.97, 1.03, 0.97], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(226,180,107,0.22) 0%, rgba(122,162,247,0.12) 40%, transparent 72%)",
          filter: "blur(32px)",
        }}
      />

      <div className="absolute w-[88%] h-[88%] rounded-full border border-dashed border-primary/18" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute w-[74%] h-[74%] rounded-full opacity-75"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(240,238,233,0.5) 0deg, rgba(226,180,107,0.45) 85deg, rgba(122,162,247,0.2) 185deg, rgba(226,180,107,0.35) 295deg, rgba(240,238,233,0.5) 360deg)",
          filter: "blur(5px)",
        }}
      />

      <div
        className="absolute w-[54%] h-[54%] rounded-full border border-primary/55"
        style={{
          boxShadow: "0 0 20px rgba(226,180,107,0.3), inset 0 0 14px rgba(226,180,107,0.2)",
        }}
      />

      <div
        className="relative z-10 w-[50%] h-[50%] rounded-full bg-[#06080f]"
        style={{
          boxShadow: "inset 0 0 30px rgba(0,0,0,1), 0 0 28px rgba(6,8,15,0.95)",
        }}
      />
    </div>
  );
}
