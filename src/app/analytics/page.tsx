import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type { ActivityLog, Course, Student } from "@/types/database";
import { AnalyticsPage } from "./AnalyticsPage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Analytics | LearnHub",
  description: "View your learning analytics and activity patterns",
};

async function AnalyticsData() {
  const supabase = await createClient();

  const [activityResult, coursesResult, studentResult] = await Promise.all([
    supabase.from("activity_logs").select("*").order("activity_date", { ascending: true }),
    supabase.from("courses").select("*"),
    supabase.from("students").select("*").limit(1),
  ]);

  const activityLogs: ActivityLog[] = activityResult.data ?? [];
  const courses: Course[] = coursesResult.data ?? [];
  const student = (studentResult.data as Student[] | null)?.[0];
  const streakDays = student?.streak_days ?? 0;
  const totalXp = student?.total_xp ?? 0;

  return (
    <AnalyticsPage
      activityLogs={activityLogs}
      courses={courses}
      streakDays={streakDays}
      totalXp={totalXp}
    />
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="h-8 w-48 rounded-lg bg-slate-100/60 dark:bg-slate-800/60 animate-skeleton-pulse mb-2" />
          <div className="h-4 w-72 rounded bg-slate-100/40 dark:bg-slate-800/40 animate-skeleton-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[120px] animate-skeleton-pulse" />
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[300px] animate-skeleton-pulse" />
        </div>
      }
    >
      <AnalyticsData />
    </Suspense>
  );
}
