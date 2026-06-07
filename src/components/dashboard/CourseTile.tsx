"use client";

import type { Course } from "@/types/database";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { BentoCard } from "./BentoCard";

interface CourseTileProps {
  course: Course;
}

export function CourseTile({ course }: CourseTileProps) {
  return (
    <BentoCard className="min-h-[180px] flex flex-col">
      <div className="flex-1">
        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-sky-500/20 border border-blue-500/10 mb-4">
          <DynamicIcon
            name={course.icon_name}
            className="h-5 w-5 text-blue-400"
          />
        </div>

        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1 leading-tight">
          {course.title}
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Started{" "}
          {new Date(course.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </p>
      </div>

      <ProgressBar progress={course.progress} title={course.title} />
    </BentoCard>
  );
}
