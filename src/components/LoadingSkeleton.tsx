import React from 'react';
import { Compass, Sparkles, ShieldCheck } from 'lucide-react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-4 py-4">
      {/* Animated Lottie Radar Bar Header */}
      <div className="app-surface border app-border rounded-2xl p-4 flex items-center justify-between overflow-hidden relative shadow-xs">
        {/* Scanning Light Beam Animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/10 dark:via-indigo-400/20 to-transparent animate-lottie-scan pointer-events-none" />

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center animate-spin">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                Scanning Candidate Experience Database...
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            </div>
            <p className="text-[11px] app-text-muted">
              Loading round-by-round interview breakdowns & verdict stats
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300">
          ⚡ Loading Insights
        </span>
      </div>

      {/* Grid of Skeleton Cards with Wave shimmer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="app-surface border app-border rounded-2xl p-5 space-y-4 relative overflow-hidden shadow-xs"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            {/* Shimmer Sweep Layer */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-slate-200/40 dark:via-slate-800/60 to-transparent animate-pulse" />

            {/* Top Row: Company & Verdict */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse shrink-0" />
                <div className="space-y-1.5">
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-28 animate-pulse" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-20 animate-pulse" />
                </div>
              </div>
              <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-24 animate-pulse" />
            </div>

            {/* Middle Content Blocks */}
            <div className="space-y-2 pt-2">
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-4/5 animate-pulse" />
            </div>

            {/* Bottom Footer Stats */}
            <div className="pt-3 border-t app-border flex items-center justify-between">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-20 animate-pulse" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
