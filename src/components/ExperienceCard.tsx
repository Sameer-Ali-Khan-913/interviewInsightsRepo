import React from 'react';
import { 
  ShieldCheck, Star, ThumbsUp, ArrowRight, Building2, 
  Sparkles, Code, Stethoscope, Landmark, Cpu, DollarSign, Briefcase 
} from 'lucide-react';
import { InterviewExperience, IndustryCategory } from '../types';

interface ExperienceCardProps {
  experience: InterviewExperience;
  onSelect: (exp: InterviewExperience) => void;
  onHelpfulVote?: (id: string, e: React.MouseEvent) => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  onSelect,
  onHelpfulVote,
}) => {
  const getVerdictClass = (verdict: string) => {
    switch (verdict) {
      case 'Worth Joining':
        return 'verdict-worth';
      case 'Not Worth Joining':
        return 'verdict-not';
      case 'Mixed':
        return 'verdict-mixed';
      default:
        return 'app-surface-subtle text-slate-700 dark:text-slate-300 border app-border';
    }
  };

  const getCategoryIcon = (category: IndustryCategory) => {
    switch (category) {
      case 'IT':
        return <Code className="w-3.5 h-3.5 text-sky-500" />;
      case 'Medical/Healthcare':
        return <Stethoscope className="w-3.5 h-3.5 text-rose-500" />;
      case 'Government/PSU':
        return <Landmark className="w-3.5 h-3.5 text-amber-500" />;
      case 'Core Engineering':
        return <Cpu className="w-3.5 h-3.5 text-purple-500" />;
      case 'Finance/Banking':
        return <DollarSign className="w-3.5 h-3.5 text-emerald-500" />;
      case 'Non-IT':
        return <Briefcase className="w-3.5 h-3.5 text-indigo-500" />;
      default:
        return <Building2 className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  const getOutcomeBadgeClass = (outcome: string) => {
    if (outcome === 'Selected') return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20';
    if (outcome === 'Shortlisted') return 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20';
    return 'app-surface-subtle app-text-muted border app-border';
  };

  return (
    <div
      onClick={() => onSelect(experience)}
      className="group app-surface border app-border hover:border-slate-400 dark:hover:border-slate-600 rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden transform hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Accent Reveal Line on top hover */}
      <div 
        className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background: 'var(--color-accent-gradient)',
        }}
      />

      <div>
        {/* Header Row: Company, Role, Verified Badge & Verdict Pill */}
        <div className="flex items-start justify-between gap-3 mb-3 pt-0.5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="company-title font-display font-bold text-xl sm:text-2xl transition-colors">
                {experience.companyName}
              </h3>
              {experience.isVerified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                  <ShieldCheck className="w-3 h-3 text-cyan-500" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-300 mt-0.5">
              {experience.role}
            </p>
          </div>

          {/* Verdict Pill Badge with dot indicator */}
          <div className={`verdict-pill ${getVerdictClass(experience.verdict)} shrink-0 shadow-sm`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            <span>{experience.verdict}</span>
          </div>
        </div>

        {/* Category Tag & CTC Salary Badge Row */}
        <div className="flex flex-wrap items-center gap-2 text-xs app-text-muted mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg app-surface-subtle border app-border font-semibold text-slate-800 dark:text-slate-200">
            {getCategoryIcon(experience.industryCategory)}
            <span>{experience.industryCategory}</span>
          </span>

          {experience.salary && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-bold text-xs">
              <span>💰 CTC: {experience.salary}</span>
            </span>
          )}

          <span className="truncate max-w-[180px]" title={experience.candidateBackground}>
            • {experience.candidateBackground}
          </span>
        </div>

        {/* AI Summary Excerpt if available, else prep tips excerpt */}
        <div className="p-3.5 rounded-xl bg-slate-100/70 dark:bg-slate-900/80 border app-border text-xs text-slate-800 dark:text-slate-200 mb-4 leading-relaxed line-clamp-3">
          {experience.aiSummary ? (
            <div className="flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span><strong className="text-indigo-700 dark:text-indigo-300">TL;DR:</strong> {experience.aiSummary}</span>
            </div>
          ) : (
            <p><strong className="text-amber-600 dark:text-amber-400">Prep Tip:</strong> {experience.prepTips}</p>
          )}
        </div>

        {/* Key Post-Joining Pro Teaser */}
        {experience.pros.length > 0 && (
          <div className="text-xs space-y-1 mb-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Key Workplace Highlight:
            </div>
            <p className="text-slate-600 dark:text-slate-300 font-medium truncate">
              ✓ {experience.pros[0]}
            </p>
          </div>
        )}
      </div>

      {/* Card Footer: Difficulty Stars, Outcome & Action */}
      <div className="pt-3 border-t app-border flex items-center justify-between text-xs mt-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center text-amber-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= experience.difficultyRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${getOutcomeBadgeClass(experience.outcome)}`}>
            {experience.outcome}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onHelpfulVote && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onHelpfulVote(experience.id, e);
              }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-600 transition-colors"
              title="Helpful submission"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span className="font-bold text-[11px]">{experience.helpfulCount || 0}</span>
            </button>
          )}

          <span className="font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 text-xs">
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
