"use client";

import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";
import type { Course, ActivityLog } from "@/types/database";
import { HeroTile } from "./HeroTile";
import { CourseTile } from "./CourseTile";
import { ActivityTile } from "./ActivityTile";
import { EmptyState } from "./EmptyState";

interface DashboardProps {
  courses: Course[];
  studentName: string;
  streakDays: number;
  activityLogs: ActivityLog[];
}

export function Dashboard({ courses, studentName, streakDays, activityLogs }: DashboardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : staggerContainer}
      initial={shouldReduceMotion ? undefined : "hidden"}
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 lg:p-8"
    >
      <HeroTile
        studentName={studentName}
        streakDays={streakDays}
        activeCourseCount={courses.length}
      />

      {courses.length > 0 ? (
        courses.map((course) => (
          <CourseTile key={course.id} course={course} />
        ))
      ) : (
        <EmptyState />
      )}

      <ActivityTile activityLogs={activityLogs} />
    </motion.div>
  );
}
