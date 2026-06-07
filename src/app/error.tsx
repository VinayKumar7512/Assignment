"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

/**
 * Error boundary for the dashboard route.
 * Gracefully handles Supabase connection failures with retry.
 * 
 * Note: This version of Next.js uses `unstable_retry` instead of `reset`
 * for re-fetching and re-rendering the error boundary's children.
 */
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <section className="flex items-center justify-center min-h-[60vh] p-6">
      <article className="text-center max-w-md">
        {/* Error icon */}
        <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-red-500/10 border border-red-500/20 mx-auto mb-6">
          <AlertTriangle className="h-8 w-8 text-red-400" />
        </div>

        {/* Error message */}
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          Unable to load your dashboard
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
          We couldn&apos;t connect to the database. This might be a temporary
          issue — please try again in a moment.
        </p>

        {/* Error details (dev only) */}
        {process.env.NODE_ENV === "development" && error.message && (
          <details className="mb-6 text-left">
            <summary className="text-xs text-slate-500 dark:text-slate-400 cursor-pointer hover:text-slate-400 transition-colors">
              Error details
            </summary>
            <pre className="mt-2 p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/50 text-xs text-red-300 overflow-auto">
              {error.message}
            </pre>
          </details>
        )}

        {/* Retry button using Next.js unstable_retry() */}
        <button
          onClick={() => unstable_retry()}
          aria-label="Retry loading dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 dark:text-white text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      </article>
    </section>
  );
}
