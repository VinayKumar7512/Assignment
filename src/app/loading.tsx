import { SkeletonCard } from "@/components/ui/SkeletonCard";

/**
 * Route-level loading skeleton matching the full Bento grid layout.
 * Skeleton dimensions match final components to prevent layout shifts.
 * Automatically wrapped in Suspense by Next.js.
 */
export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 lg:p-8">
      {/* Hero skeleton — spans 2 columns */}
      <div
        aria-hidden="true"
        className="col-span-1 md:col-span-2 lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[200px] animate-skeleton-pulse"
      >
        <div className="h-4 w-32 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-2" />
        <div className="h-8 w-3/4 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-3" />
        <div className="h-4 w-1/2 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-6" />
        <div className="flex gap-3">
          <div className="h-10 w-36 rounded-xl bg-slate-100/60 dark:bg-slate-800/60" />
          <div className="h-10 w-40 rounded-xl bg-slate-100/60 dark:bg-slate-800/60" />
        </div>
      </div>

      {/* Course card skeletons */}
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />

      {/* Activity skeleton — spans 2 columns */}
      <div
        aria-hidden="true"
        className="col-span-1 md:col-span-2 lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[200px] animate-skeleton-pulse"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded bg-slate-100/60 dark:bg-slate-800/60" />
          <div className="h-5 w-32 rounded-md bg-slate-100/60 dark:bg-slate-800/60" />
        </div>
        <div className="grid grid-cols-13 gap-[3px]">
          {Array.from({ length: 91 }).map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm bg-slate-100/40 dark:bg-slate-800/40"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
