"use client";

import { motion, useReducedMotion } from "framer-motion";
import { progressBarVariants } from "@/lib/animations";

interface ProgressBarProps {
  progress: number;
  title: string;
}

export function ProgressBar({ progress, title }: ProgressBarProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = progressBarVariants(progress);

  return (
    <div className="w-full" role="presentation">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">Progress</span>
        <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold tabular-nums">
          {progress}%
        </span>
      </div>
      <div
        className="h-2 w-full rounded-full bg-slate-100/80 dark:bg-slate-800/80 overflow-hidden"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${title} progress: ${progress}%`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500 will-change-transform"
          style={{ transformOrigin: "left" }}
          variants={shouldReduceMotion ? undefined : variants}
          initial={shouldReduceMotion ? { scaleX: progress / 100 } : "hidden"}
          animate="visible"
        />
      </div>
    </div>
  );
}
