"use client";

import { motion } from "framer-motion";

export default function ImagePreview({ previewUrl, onClear }) {
  if (!previewUrl) {
    return (
      <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] p-8 text-center text-sm text-slate-400">
        Your selected image preview will appear here.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-white/15 bg-white/[0.03] p-4"
    >
      <img
        src={previewUrl}
        alt="Uploaded preview"
        className="h-[220px] w-full rounded-xl object-cover"
      />
      <button
        type="button"
        onClick={onClear}
        className="mt-4 w-full rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
      >
        Remove Image
      </button>
    </motion.div>
  );
}
