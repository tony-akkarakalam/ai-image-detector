"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function DragDropUpload({ onFileSelect }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files) => {
    const file = files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleInputChange = (event) => {
    handleFiles(event.target.files);
    event.target.value = "";
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setIsDragging(false);
      }}
      onDrop={handleDrop}
      className={`flex min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
        isDragging
          ? "border-cyan-300 bg-cyan-400/15"
          : "border-white/20 bg-white/[0.03] hover:border-cyan-200/60"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleInputChange}
      />

      <div className="mb-4 rounded-2xl border border-cyan-200/30 bg-cyan-400/10 p-4 text-cyan-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-8 w-8"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M7.5 10.5 12 6m0 0 4.5 4.5M12 6v12" />
        </svg>
      </div>

      <p className="text-sm text-slate-200">Drag and drop an image here</p>
      <p className="mt-2 text-xs text-slate-400">PNG, JPG, JPEG supported</p>

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="mt-6 rounded-full bg-cyan-400/20 px-5 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/35"
      >
        Browse Image
      </button>
    </motion.div>
  );
}
