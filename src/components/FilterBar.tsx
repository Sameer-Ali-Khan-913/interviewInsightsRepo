import React from 'react';
import { Search, Filter, ShieldCheck, Check, RotateCcw } from 'lucide-react';
import { FilterState, IndustryCategory, Verdict, Outcome } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onReset: () => void;
  totalResults: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
}) => {
  const categories: (IndustryCategory | 'All')[] = [
    'All',
    'IT',
    'Non-IT',
    'Medical/Healthcare',
    'Government/PSU',
    'Core Engineering',
    'Finance/Banking',
    'Others',
  ];

  const verdicts: (Verdict | 'All')[] = ['All', 'Worth Joining', 'Not Worth Joining', 'Mixed'];

  return (
    <div className="app-surface border app-border rounded-2xl p-4 sm:p-5 mb-6 shadow-sm space-y-4">
      {/* Top Search & Filter Info Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by company (e.g. TCS, Infosys), role, or topic..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border app-border app-surface focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Verified Toggle, My Submissions & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onFilterChange({ mySubmissions: !filters.mySubmissions })}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              filters.mySubmissions
                ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'app-surface border-slate-300 dark:border-slate-700 app-text-muted hover:app-surface-subtle'
            }`}
          >
            <span>👤 My Submissions</span>
          </button>

          <button
            onClick={() => onFilterChange({ verifiedOnly: !filters.verifiedOnly })}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              filters.verifiedOnly
                ? 'bg-cyan-50 dark:bg-cyan-950/80 border-cyan-300 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300 shadow-sm'
                : 'app-surface border-slate-300 dark:border-slate-700 app-text-muted hover:app-surface-subtle'
            }`}
          >
            <ShieldCheck className={`w-3.5 h-3.5 ${filters.verifiedOnly ? 'text-cyan-600' : 'text-slate-400'}`} />
            <span>Verified Only</span>
          </button>

          {(filters.search || filters.category !== 'All' || filters.verdict !== 'All' || filters.verifiedOnly || filters.mySubmissions) && (
            <button
              onClick={onReset}
              className="p-2 rounded-xl border app-border text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Reset Filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Slider */}
      <div>
        <div className="text-[11px] font-semibold app-text-muted mb-2 uppercase tracking-wider flex items-center gap-1">
          <Filter className="w-3 h-3" />
          <span>Industry Sector</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange({ category: cat })}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                filters.category === cat
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold shadow-sm'
                  : 'app-surface border app-border app-text-muted hover:app-surface-subtle'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Verdict, Sort & Results Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t app-border text-xs">
        <div className="flex flex-wrap items-center gap-4">
          {/* Verdict Filter */}
          <div className="flex items-center gap-2">
            <span className="font-semibold app-text-muted">Post-Joining:</span>
            <div className="flex items-center gap-1">
              {verdicts.map((v) => (
                <button
                  key={v}
                  onClick={() => onFilterChange({ verdict: v })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    filters.verdict === v
                      ? v === 'Worth Joining'
                        ? 'bg-emerald-600 text-white font-semibold'
                        : v === 'Not Worth Joining'
                        ? 'bg-rose-600 text-white font-semibold'
                        : v === 'Mixed'
                        ? 'bg-amber-500 text-white font-semibold'
                        : 'bg-indigo-600 text-white font-semibold'
                      : 'app-surface border app-border app-text-muted hover:app-surface-subtle'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-2">
            <span className="font-semibold app-text-muted">Sort By:</span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border app-border">
              <button
                onClick={() => onFilterChange({ sortBy: 'recent' })}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filters.sortBy === 'recent'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Most Recent
              </button>
              <button
                onClick={() => onFilterChange({ sortBy: 'helpful' })}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filters.sortBy === 'helpful'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🔥 Most Helpful
              </button>
              <button
                onClick={() => onFilterChange({ sortBy: 'difficulty' })}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  filters.sortBy === 'difficulty'
                    ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Highest Difficulty
              </button>
            </div>
          </div>
        </div>

        <div className="font-semibold text-slate-500">
          Showing <span className="text-indigo-600 dark:text-indigo-400 font-bold">{totalResults}</span> interview insights
        </div>
      </div>
    </div>
  );
};
