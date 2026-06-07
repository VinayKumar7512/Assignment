import { BookOpen } from "lucide-react";
import { BentoCard } from "./BentoCard";

/**
 * Elegant empty state displayed when no courses are returned from Supabase.
 * Preserves the Bento grid layout and matches the dark futuristic design language.
 */
export function EmptyState() {
  return (
    <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[180px] flex items-center justify-center">
      <article className="text-center">
        <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-sky-500/10 border border-blue-500/10 mx-auto mb-4">
          <BookOpen className="h-7 w-7 text-blue-400/60" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">
          No active courses
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
          Your enrolled courses will appear here. Start exploring to begin your
          learning journey.
        </p>
      </article>
    </BentoCard>
  );
}
