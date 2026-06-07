/**
 * Pulsing skeleton card for loading states.
 * Dimensions match final BentoCard to prevent layout shifts.
 */
export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <article
      aria-hidden="true"
      className={`rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 p-6 animate-skeleton-pulse ${className}`}
    >
      {/* Icon placeholder */}
      <div className="h-10 w-10 rounded-xl bg-slate-100/60 dark:bg-slate-800/60 mb-4" />
      {/* Title placeholder */}
      <div className="h-5 w-3/4 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-3" />
      {/* Subtitle placeholder */}
      <div className="h-4 w-1/2 rounded-md bg-slate-100/60 dark:bg-slate-800/60 mb-6" />
      {/* Progress bar placeholder */}
      <div className="h-2 w-full rounded-full bg-slate-100/60 dark:bg-slate-800/60" />
    </article>
  );
}
