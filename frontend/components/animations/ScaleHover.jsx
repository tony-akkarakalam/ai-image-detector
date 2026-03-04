"use client";

import { motion } from "framer-motion";

export default function ScaleHover({ children, className = "", scale = 1.03 }) {
  return (
    <motion.div whileHover={{ scale }} transition={{ duration: 0.2 }} className={className}>
      {children}
    </motion.div>
  );
}
