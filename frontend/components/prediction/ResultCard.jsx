"use client";

import { AnimatePresence, motion } from "framer-motion";

import Card from "../ui/Card";
import ConfidenceBar from "./ConfidenceBar";
import PredictionBadge from "./PredictionBadge";

export default function ResultCard({ result, isVisible }) {
  return (
    <AnimatePresence mode="wait">
      {isVisible && result ? (
        <motion.div
          key="result"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="space-y-5 p-8">
            <h3 className="font-display text-xl font-semibold text-white">Detection Result</h3>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Prediction</p>
                <PredictionBadge prediction={result.prediction} />
              </div>

              <ConfidenceBar confidence={result.confidence} prediction={result.prediction} />
            </div>
          </Card>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
