import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Achievement, Student } from "@/types/database";
import { AchievementsPage } from "./AchievementsPage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Achievements | LearnHub",
  description: "View your badges and learning milestones",
};

async function AchievementsData() {
  const supabase = await createClient();

  const [achievementsResult, studentResult] = await Promise.all([
    supabase.from("achievements").select("*").order("created_at", { ascending: true }),
    supabase.from("students").select("*").limit(1),
  ]);

  const achievements: Achievement[] = achievementsResult.data ?? [];
  const student = (studentResult.data as Student[] | null)?.[0];
  const totalXp = student?.total_xp ?? 0;

  return <AchievementsPage achievements={achievements} totalXp={totalXp} />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="h-8 w-48 rounded-lg bg-slate-100/60 dark:bg-slate-800/60 animate-skeleton-pulse mb-2" />
          <div className="h-4 w-72 rounded bg-slate-100/40 dark:bg-slate-800/40 animate-skeleton-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[200px] animate-skeleton-pulse" />
            ))}
          </div>
        </div>
      }
    >
      <AchievementsData />
    </Suspense>
  );
}
