"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, BookOpen, SlidersHorizontal } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";
import type { Course } from "@/types/database";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { BentoCard } from "@/components/dashboard/BentoCard";

interface CoursesPageProps {
  courses: Course[];
}

export function CoursesPage({ courses }: CoursesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "in-progress" | "completed">("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "completed" && course.progress >= 100) ||
      (filterStatus === "in-progress" && course.progress < 100);
    return matchesSearch && matchesFilter;
  });

  const totalProgress = courses.length > 0
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
    : 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          My Courses
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Track your progress across all enrolled courses
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <BentoCard className="!p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/10">
              <BookOpen className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{courses.length}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Total Courses</p>
            </div>
          </div>
        </BentoCard>
        <BentoCard className="!p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-green-500/10 border border-green-500/10">
              <SlidersHorizontal className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{totalProgress}%</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Avg. Progress</p>
            </div>
          </div>
        </BentoCard>
        <BentoCard className="!p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/10">
              <BookOpen className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {courses.filter((c) => c.progress >= 100).length}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Completed</p>
            </div>
          </div>
        </BentoCard>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 dark:text-slate-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="course-search"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/50 text-slate-800 dark:text-slate-200 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "in-progress", "completed"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                filterStatus === status
                  ? "bg-blue-600 text-slate-900 dark:text-white shadow-lg shadow-blue-500/20"
                  : "bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700/50"
              }`}
            >
              {status === "all" ? "All" : status === "in-progress" ? "In Progress" : "Completed"}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <motion.div key={course.id} variants={shouldReduceMotion ? undefined : fadeUp}>
              <BentoCard className="min-h-[240px] flex flex-col">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-sky-500/20 border border-blue-500/10">
                      <DynamicIcon name={course.icon_name} className="h-6 w-6 text-blue-400" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        course.progress >= 100
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      }`}
                    >
                      {course.progress >= 100 ? "Completed" : "In Progress"}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 leading-tight">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                    Started{" "}
                    {new Date(course.created_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <ProgressBar progress={course.progress} title={course.title} />
              </BentoCard>
            </motion.div>
          ))
        ) : (
          <motion.div variants={shouldReduceMotion ? undefined : fadeUp} className="col-span-full">
            <BentoCard className="min-h-[200px] flex items-center justify-center">
              <div className="text-center">
                <Search className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">No courses found</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {searchQuery
                    ? `No courses matching "${searchQuery}"`
                    : "No courses in this category"}
                </p>
              </div>
            </BentoCard>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
