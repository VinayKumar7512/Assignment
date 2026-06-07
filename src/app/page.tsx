import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { CoursesSkeleton } from "@/components/ui/CoursesSkeleton";
import type { Course, Student, ActivityLog } from "@/types/database";

export const dynamic = "force-dynamic";

async function DashboardData() {
  const supabase = await createClient();

  // grab everything at once
  const [coursesResult, studentResult, activityResult, settingsResult] = await Promise.all([
    supabase.from("courses").select("*").order("created_at", { ascending: true }),
    supabase.from("students").select("*").limit(1),
    supabase.from("activity_logs").select("*").order("activity_date", { ascending: true }),
    supabase.from("student_settings").select("*").limit(1),
  ]);

  if (coursesResult.error) {
    throw new Error(`Failed to fetch courses: ${coursesResult.error.message}`);
  }

  const courses: Course[] = coursesResult.data ?? [];
  const student = (studentResult.data as Student[] | null)?.[0];
  const settingsRow = settingsResult.data?.[0] as any;
  const studentName = settingsRow?.student_name ?? student?.name ?? "Student";
  const streakDays = student?.streak_days ?? 0;
  const activityLogs: ActivityLog[] = activityResult.data ?? [];

  return (
    <Dashboard
      courses={courses}
      studentName={studentName}
      streakDays={streakDays}
      activityLogs={activityLogs}
    />
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 lg:p-8">
          <CoursesSkeleton />
        </div>
      }
    >
      <DashboardData />
    </Suspense>
  );
}
