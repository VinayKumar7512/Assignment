import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Course } from "@/types/database";
import { CoursesPage } from "./CoursesPage.tsx";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses | LearnHub",
  description: "Browse and track your enrolled courses",
};

async function CourseData() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  const courses: Course[] = data ?? [];
  return <CoursesPage courses={courses} />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="h-8 w-48 rounded-lg bg-slate-100/60 dark:bg-slate-800/60 animate-skeleton-pulse mb-2" />
          <div className="h-4 w-72 rounded bg-slate-100/40 dark:bg-slate-800/40 animate-skeleton-pulse mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[240px] animate-skeleton-pulse">
                <div className="h-10 w-10 rounded-xl bg-slate-100/60 dark:bg-slate-800/60 mb-4" />
                <div className="h-5 w-3/4 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-2" />
                <div className="h-4 w-1/2 rounded bg-slate-100/40 dark:bg-slate-800/40 mb-6" />
                <div className="h-2 w-full rounded-full bg-slate-100/60 dark:bg-slate-800/60" />
              </div>
            ))}
          </div>
        </div>
      }
    >
      <CourseData />
    </Suspense>
  );
}
