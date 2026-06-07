"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideProps } from "lucide-react";
import type { ComponentType } from "react";

interface NavItemProps {
  icon: ComponentType<LucideProps>;
  label: string;
  href: string;
  isActive: boolean;
  isCollapsed: boolean;
  layoutIdPrefix?: string;
}

export function NavItem({
  icon: Icon,
  label,
  href,
  isActive,
  isCollapsed,
  layoutIdPrefix = "nav",
}: NavItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={`relative flex ${layoutIdPrefix === "mobile" ? "flex-col gap-1" : "items-center justify-center md:justify-start gap-3"} px-3 py-2.5 rounded-xl w-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        isActive
          ? "text-slate-900 dark:text-white"
          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
      }`}
    >
      {/* active bg highlight with layoutId for smooth sliding between tabs */}
      {isActive && (
        <motion.span
          layoutId={`${layoutIdPrefix}-activeNav`}
          className="absolute inset-0 rounded-xl bg-slate-200 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700/50"
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 400, damping: 28 }
          }
          style={{ zIndex: -1 }}
        />
      )}
      <Icon className={`h-5 w-5 shrink-0 ${isCollapsed && layoutIdPrefix === "mobile" ? "mx-auto" : ""}`} />
      {!isCollapsed && (
        <span className="text-sm font-medium truncate">{label}</span>
      )}
      {isCollapsed && layoutIdPrefix === "mobile" && (
        <span className="text-[10px] font-medium text-center truncate">{label}</span>
      )}
    </Link>
  );
}
