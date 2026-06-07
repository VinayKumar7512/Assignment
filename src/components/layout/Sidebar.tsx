"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  Trophy,
  ChevronLeft,
  GraduationCap,
} from "lucide-react";
import { NavItem } from "./NavItem";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: BookOpen, label: "Courses", href: "/courses" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Trophy, label: "Achievements", href: "/achievements" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <aside
      className={`hidden lg:flex flex-col h-screen sticky top-0 border-r border-slate-200 dark:border-slate-800/50 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl transition-all duration-300 ${
        isCollapsed ? "w-[72px]" : "w-[240px]"
      } lg:${isCollapsed ? "w-[72px]" : "w-[240px]"}`}
    >
      <header className="flex items-center gap-3 px-4 py-6 border-b border-slate-200 dark:border-slate-800/50">
        <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 shrink-0">
          <GraduationCap className="h-5 w-5 text-slate-900 dark:text-white" />
        </span>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="text-lg font-bold bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent whitespace-nowrap"
            >
              LearnHub
            </motion.span>
          )}
        </AnimatePresence>
      </header>

      <nav aria-label="Primary Navigation" className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            href={item.href}
            isActive={pathname === item.href}
            isCollapsed={isCollapsed}
            layoutIdPrefix="sidebar"
          />
        ))}
      </nav>

      <footer className="px-3 py-4 border-t border-slate-200 dark:border-slate-800/50">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex items-center justify-center w-full py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <motion.span
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.span>
        </button>
      </footer>
    </aside>
  );
}
