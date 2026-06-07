"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Clock,
  Flame,
  TrendingUp,
  Zap,
  BarChart3,
} from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";
import type { ActivityLog, Course } from "@/types/database";
import { BentoCard } from "@/components/dashboard/BentoCard";

interface AnalyticsPageProps {
  activityLogs: ActivityLog[];
  courses: Course[];
  streakDays: number;
  totalXp: number;
}

function getIntensity(minutes: number): number {
  if (minutes === 0) return 0;
  if (minutes <= 15) return 1;
  if (minutes <= 45) return 2;
  if (minutes <= 90) return 3;
  return 4;
}

const intensityColors = [
  "bg-slate-100/40 dark:bg-slate-800/40",
  "bg-blue-900/60",
  "bg-blue-700/70",
  "bg-blue-500/80",
  "bg-blue-400",
];

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function AnalyticsPage({ activityLogs, courses, streakDays, totalXp }: AnalyticsPageProps) {
  const shouldReduceMotion = useReducedMotion();

  const stats = useMemo(() => {
    const totalMinutes = activityLogs.reduce((sum, l) => sum + l.minutes_spent, 0);
    const totalHours = Math.round(totalMinutes / 60);
    const activeDays = activityLogs.filter((l) => l.minutes_spent > 0).length;
    const avgDaily = activeDays > 0 ? Math.round(totalMinutes / activeDays) : 0;

    return { totalHours, activeDays, avgDaily };
  }, [activityLogs]);

  // weekly breakdown last 7 days
  const weeklyData = useMemo(() => {
    const today = new Date();
    const days: { label: string; minutes: number; date: string }[] = [];
    const dateMap = new Map<string, number>();
    activityLogs.forEach((l) => dateMap.set(l.activity_date, l.minutes_spent));

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const dayIndex = date.getDay();
      // convert sunday=0 to mon=0 format
      const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
      days.push({
        label: dayLabels[adjustedIndex],
        minutes: dateMap.get(dateStr) ?? 0,
        date: dateStr,
      });
    }
    return days;
  }, [activityLogs]);

  const maxWeeklyMinutes = Math.max(...weeklyData.map((d) => d.minutes), 1);

  // heatmap data - 364 cells
  const heatmapData = useMemo(() => {
    const dateMap = new Map<string, number>();
    activityLogs.forEach((l) => dateMap.set(l.activity_date, l.minutes_spent));

    const data: number[] = [];
    const today = new Date();
    for (let i = 363; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      data.push(getIntensity(dateMap.get(dateStr) ?? 0));
    }
    return data;
  }, [activityLogs]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Analytics
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Insights into your learning patterns and progress
        </p>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate="visible"
        className="space-y-6"
      >
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-blue-500/10 border border-blue-500/10">
                <Clock className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalHours}h</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Total Study Time</p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-orange-500/10 border border-orange-500/10">
                <Flame className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{streakDays}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Day Streak</p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-green-500/10 border border-green-500/10">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.avgDaily}m</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Avg. Daily</p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-sky-500/10 border border-sky-500/10">
                <Zap className="h-5 w-5 text-sky-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{totalXp.toLocaleString()}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Total XP</p>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">This Week</h2>
              <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">Minutes studied per day</span>
            </div>

            <div className="flex items-end gap-3 h-40">
              {weeklyData.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {day.minutes > 0 ? `${day.minutes}m` : "—"}
                  </span>
                  <div className="w-full flex items-end justify-center" style={{ height: "100px" }}>
                    <motion.div
                      className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-blue-600 to-sky-500"
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max((day.minutes / maxWeeklyMinutes) * 100, 4)}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.05 }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{day.label}</span>
                </div>
              ))}
            </div>
          </BentoCard>
        </motion.div>

        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Activity Heatmap</h2>
              <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">Last 12 months</span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div
                className="grid gap-[3px]"
                style={{
                  gridTemplateColumns: "repeat(52, 1fr)",
                  gridTemplateRows: "repeat(7, 1fr)",
                  gridAutoFlow: "column",
                }}
                role="img"
                aria-label="Learning activity heatmap"
              >
                {heatmapData.map((level, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm ${intensityColors[level]} transition-colors`}
                    title={`Activity level: ${level}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-3 justify-end">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mr-1">Less</span>
              {intensityColors.map((color, i) => (
                <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
              ))}
              <span className="text-[10px] text-slate-500 dark:text-slate-400 ml-1">More</span>
            </div>
          </BentoCard>
        </motion.div>

        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Course Progress</h2>
            </div>

            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {course.title}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-400 tabular-nums ml-2 shrink-0">
                        {course.progress}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100/80 dark:bg-slate-800/80 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">No courses enrolled yet</p>
              )}
            </div>
          </BentoCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
