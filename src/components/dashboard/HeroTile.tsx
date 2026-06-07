"use client";

import { useState, useEffect } from "react";
import { Flame, Sparkles } from "lucide-react";
import { BentoCard } from "./BentoCard";

interface HeroTileProps {
  studentName: string;
  streakDays: number;
  activeCourseCount: number;
}

export function HeroTile({ studentName, streakDays, activeCourseCount }: HeroTileProps) {
  // client-side date to avoid hydration mismatches
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[200px]">
      <section>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1 min-h-[20px]">
              {currentDate}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400 bg-clip-text text-transparent">
                {studentName}
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
              Keep the momentum going! You&apos;re making great progress on your
              learning journey.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-bold text-amber-300 tabular-nums">
              {streakDays}
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/30">
            <Flame className="h-5 w-5 text-orange-400" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {streakDays}-day streak
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/30">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {activeCourseCount} course{activeCourseCount !== 1 ? "s" : ""} active
            </span>
          </div>
        </div>
      </section>
    </BentoCard>
  );
}
