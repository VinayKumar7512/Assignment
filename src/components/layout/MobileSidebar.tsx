"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  Trophy,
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

export function MobileSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Sticky Header */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/50">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 shrink-0">
            <GraduationCap className="h-4 w-4 text-slate-900 dark:text-white" />
          </span>
          <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
            LearnHub
          </span>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Sliding Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-[280px] bg-white dark:bg-slate-950 shadow-2xl border-r border-slate-200 dark:border-slate-800/50 flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-6 border-b border-slate-200 dark:border-slate-800/50">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 shrink-0">
                    <GraduationCap className="h-5 w-5 text-slate-900 dark:text-white" />
                  </span>
                  <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
                    LearnHub
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                  <div key={item.label} onClick={() => setIsOpen(false)}>
                    <NavItem
                      icon={item.icon}
                      label={item.label}
                      href={item.href}
                      isActive={pathname === item.href}
                      isCollapsed={false}
                      layoutIdPrefix="mobile-drawer"
                    />
                  </div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
