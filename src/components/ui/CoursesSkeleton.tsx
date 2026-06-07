export function CoursesSkeleton() {
  return (
    <>
      <div className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[200px] rounded-3xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 animate-skeleton-pulse" />
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          className="col-span-1 rounded-3xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 min-h-[200px] animate-skeleton-pulse"
        />
      ))}
      <div className="col-span-1 md:col-span-2 lg:col-span-4 min-h-[200px] rounded-3xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 animate-skeleton-pulse mt-4" />
    </>
  );
}
