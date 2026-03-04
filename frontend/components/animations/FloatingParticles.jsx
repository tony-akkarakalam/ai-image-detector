"use client";

import { motion } from "framer-motion";

const PARTICLE_COUNT = 22;

export default function FloatingParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {Array.from({ length: PARTICLE_COUNT }).map((_, index) => {
        const left = (index * 17) % 100;
        const top = (index * 29) % 100;
        const duration = 8 + (index % 6);
        const size = 4 + (index % 4) * 2;
        const delay = (index % 7) * 0.35;

        return (
          <motion.span
            key={index}
            className="absolute rounded-full bg-cyan-200/20"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}
      <div className="glass-grid absolute inset-0" />
    </div>
  );
}
