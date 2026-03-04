"use client";

import { motion } from "framer-motion";

export default function ConfidenceBar({ confidence = 0, prediction = "" }) {
  const clamped = Math.max(0, Math.min(1, confidence));
  const width = `${(clamped * 100).toFixed(1)}%`;
  const isReal = prediction === "Real Image";

  return (
    <div className="space-y-2">
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={`h-full rounded-full ${
            isReal ? "bg-gradient-to-r from-emerald-400 to-teal-300" : "bg-gradient-to-r from-red-500 to-orange-400"
          }`}
          initial={{ width: 0 }}
          animate={{ width }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </div>
      <p className="text-sm text-slate-300">Confidence: {(clamped * 100).toFixed(1)}%</p>
    </div>
  );
}
