import React from 'react';
import { ShieldCheck, Sparkles, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

interface HeroSectionProps {
  onBrowse: () => void;
  onSubmit: () => void;
  totalCount: number;
  companyCount?: number;
  industryCount?: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBrowse,
  onSubmit,
  totalCount,
  companyCount = 18,
  industryCount = 6,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl border app-border app-surface p-6 sm:p-10 mb-8 shadow-xl transition-all">
      {/* Soft Mesh Gradient Blobs in Theme Primary/Secondary colors */}
      <div 
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20 transition-all duration-500"
        style={{
          background: 'radial-gradient(circle, var(--color-primary) 0%, var(--color-secondary) 100%)',
        }}
      />
      <div 
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-15 transition-all duration-500"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary) 0%, var(--color-primary) 100%)',
        }}
      />

      <div className="relative z-10 max-w-4xl">
        {/* Homepage Trust Strip */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold text-indigo-700 dark:text-indigo-300 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{totalCount} Real Experiences Shared</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            {companyCount}+ Verified Companies
          </span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            {industryCount} Industry Sectors
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] app-text-main mb-4">
          Master Every Round with Unfiltered <span className="font-stylish text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 dark:from-sky-400 dark:via-indigo-300 dark:to-teal-300">Interview Insights.</span>
        </h1>

        {/* One Line Differentiator */}
        <p className="text-sm sm:text-base app-text-muted leading-relaxed mb-6 max-w-2xl font-normal">
          Before the interview, read the room. Discover exact questions asked in technical & HR rounds, real offer numbers, and post-joining workplace reality.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button
            onClick={onBrowse}
            className="px-6 py-3 rounded-xl app-btn-primary font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all active:scale-95"
          >
            <span>Explore Candidate Feed ({totalCount}+)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onSubmit}
            className="px-5 py-3 rounded-xl app-surface-subtle border app-border hover:border-slate-400 dark:hover:border-slate-600 app-text-main font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all active:scale-95"
          >
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Differentiator Pillars Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t app-border text-xs app-text-muted">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span><strong className="app-text-main font-semibold">Exact Questions:</strong> Code snippets, pseudocode & DSA</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Building2 className="w-4 h-4 text-amber-500 shrink-0" />
            <span><strong className="app-text-main font-semibold">Culture Verdict:</strong> Pay bands, WFH policy & overtime</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-500 shrink-0" />
            <span><strong className="app-text-main font-semibold">Verified Submissions:</strong> Real offer letter verification</span>
          </div>
        </div>
      </div>
    </div>
  );
};
