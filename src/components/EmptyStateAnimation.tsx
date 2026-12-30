import React from 'react';
import { Search, Compass, Sparkles, Filter, PlusCircle, RotateCcw, FileQuestion } from 'lucide-react';
import { FilterState } from '../types';

interface EmptyStateAnimationProps {
  filters: FilterState;
  onResetFilters: () => void;
  onSelectSearchQuick: (query: string) => void;
  onSubmitNew: () => void;
}

export const EmptyStateAnimation: React.FC<EmptyStateAnimationProps> = ({
  filters,
  onResetFilters,
  onSelectSearchQuick,
  onSubmitNew,
}) => {
  const hasActiveFilters =
    filters.search ||
    filters.category !== 'All' ||
    filters.verdict !== 'All' ||
    filters.verifiedOnly ||
    filters.mySubmissions;

  return (
    <div className="app-surface border app-border rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto my-8 relative overflow-hidden shadow-xl transition-all">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* LOTTIE-LIKE ANIMATED CENTERPIECE GRAPHIC */}
      <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
        {/* Outer Rotating Dash Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-400/30 dark:border-indigo-500/20 animate-lottie-spin pointer-events-none" />

        {/* Inner Counter-Rotating Orbit Ring with Orbiting Nodes */}
        <div className="absolute inset-3 rounded-full border border-slate-300/40 dark:border-slate-700/40 animate-lottie-spin-reverse pointer-events-none flex items-center justify-center">
          <div className="absolute -top-1.5 w-3 h-3 rounded-full bg-indigo-500 shadow-sm" />
          <div className="absolute -bottom-1.5 w-3 h-3 rounded-full bg-amber-500 shadow-sm" />
        </div>

        {/* Pulsing Concentric Radar Target Wave */}
        <div className="absolute inset-8 rounded-full bg-indigo-500/5 dark:bg-indigo-500/10 animate-lottie-pulse pointer-events-none" />

        {/* Floating Paper Card 1 (Top Left) */}
        <div className="absolute top-2 left-2 p-2 rounded-xl bg-white dark:bg-slate-800 border app-border shadow-md animate-lottie-float z-10 hidden sm:flex items-center gap-1.5">
          <FileQuestion className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">DSA & System Design</span>
        </div>

        {/* Floating Paper Card 2 (Bottom Right) */}
        <div className="absolute bottom-2 right-2 p-2 rounded-xl bg-white dark:bg-slate-800 border app-border shadow-md animate-lottie-float-delayed z-10 hidden sm:flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">Offer CTC Data</span>
        </div>

        {/* Twinkling Sparkles */}
        <Sparkles className="absolute top-6 right-8 w-4 h-4 text-amber-400 animate-lottie-sparkle pointer-events-none" />
        <Sparkles className="absolute bottom-8 left-8 w-4 h-4 text-indigo-400 animate-lottie-sparkle pointer-events-none" style={{ animationDelay: '1s' }} />

        {/* Center Illuminated Lens Emblem */}
        <div className="relative z-20 w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 transform transition-transform hover:scale-105">
          <Search className="w-9 h-9 animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
      </div>

      {/* TEXT HEADINGS */}
      <div className="relative z-10 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-700 dark:text-amber-300">
          <Compass className="w-3.5 h-3.5" />
          <span>No Matching Records Found</span>
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {filters.search ? (
            <>
              Zero experiences found for <span className="text-indigo-600 dark:text-indigo-400 font-black">"{filters.search}"</span>
            </>
          ) : (
            'No Experiences Match Active Filters'
          )}
        </h3>

        <p className="text-xs app-text-muted leading-relaxed max-w-md mx-auto">
          We couldn't find any candidate interview breakdowns matching your current search parameters or category selection.
        </p>
      </div>

      {/* QUICK SUGGESTIONS / POPULAR SEARCH CHIPS */}
      <div className="relative z-10 mt-6 pt-5 border-t app-border">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Try searching for popular companies or roles:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6">
          {['TCS', 'Infosys', 'Amazon', 'Wipro', 'Accenture', 'IT'].map((term) => (
            <button
              key={term}
              onClick={() => onSelectSearchQuick(term)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:hover:text-indigo-300 border app-border transition-all"
            >
              🔍 {term}
            </button>
          ))}
        </div>

        {/* PRIMARY ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="px-4 py-2.5 rounded-xl border app-border app-surface hover:app-surface-subtle text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-2 shadow-xs transition-all hover:scale-[1.02]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-indigo-500" />
              <span>Reset Filters</span>
            </button>
          )}

          <button
            onClick={onSubmitNew}
            className="px-4 py-2.5 rounded-xl app-btn-primary font-bold text-xs flex items-center gap-2 shadow-md hover:scale-[1.02]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Be First to Share for {filters.search || 'this Role'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
