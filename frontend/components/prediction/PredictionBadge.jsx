"use client";

import { motion } from "framer-motion";

export default function PredictionBadge({ prediction }) {
  const isReal = prediction === "Real Image";

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
      className={`inline-flex rounded-full px-4 py-1.5 text-sm font-semibold ${
        isReal
          ? "border border-emerald-300/30 bg-emerald-400/20 text-emerald-100"
          : "border border-red-300/30 bg-red-500/20 text-red-100"
      }`}
    >
      {prediction}
    </motion.div>
  );
}
