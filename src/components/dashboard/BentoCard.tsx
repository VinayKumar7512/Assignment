"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cardHoverTransition, glowVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoCard({ children, className }: BentoCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : "hover"}
      initial="idle"
      variants={glowVariants}
      transition={cardHoverTransition}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 backdrop-blur-md transition-colors hover:border-slate-300 dark:hover:border-slate-700/50",
        "gpu-accelerated",
        className
      )}
    >
      <div className="absolute inset-0 pointer-events-none gradient-mesh opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-0 pointer-events-none grain-texture opacity-[0.15]" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  );
}
