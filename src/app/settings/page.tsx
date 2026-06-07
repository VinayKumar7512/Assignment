import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type { StudentSettings } from "@/types/database";
import { SettingsPage } from "./SettingsPage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Settings | LearnHub",
  description: "Manage your profile and preferences",
};

async function SettingsData() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("student_settings")
    .select("*")
    .limit(1);

  const row = (data as StudentSettings[] | null)?.[0];

  if (!row) {
    const defaults: StudentSettings = {
      id: "",
      student_name: "Student",
      email: "",
      notifications_enabled: true,
      email_digest: "weekly",
      theme: "dark",
      language: "en",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return <SettingsPage settings={defaults} />;
  }

  return <SettingsPage settings={row} />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="h-8 w-48 rounded-lg bg-slate-100/60 dark:bg-slate-800/60 animate-skeleton-pulse mb-2" />
          <div className="h-4 w-72 rounded bg-slate-100/40 dark:bg-slate-800/40 animate-skeleton-pulse mb-8" />
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[160px] animate-skeleton-pulse" />
            ))}
          </div>
        </div>
      }
    >
      <SettingsData />
    </Suspense>
  );
}
