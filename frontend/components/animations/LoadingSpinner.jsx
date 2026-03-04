"use client";

import { motion } from "framer-motion";

export default function LoadingSpinner({ small = false }) {
  const sizeClass = small ? "h-4 w-4 border-2" : "h-10 w-10 border-[3px]";

  return (
    <motion.div
      className={`${sizeClass} rounded-full border-white/25 border-t-cyan-300`}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
    />
  );
}
