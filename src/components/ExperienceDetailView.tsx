import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, ShieldCheck, Star, ThumbsUp, Sparkles, Send, 
  CheckCircle, XCircle, AlertTriangle, Building2, HelpCircle, 
  CheckCircle2, Flame, Award, BookOpen, Clock, Lightbulb, Compass
} from 'lucide-react';
import { InterviewExperience, PrepAssistantMessage } from '../types';

interface ExperienceDetailViewProps {
  experience: InterviewExperience;
  allExperiences?: InterviewExperience[];
  onBack: () => void;
  onSelectRelated: (exp: InterviewExperience) => void;
  onHelpfulVote: (id: string) => void;
}

export const ExperienceDetailView: React.FC<ExperienceDetailViewProps> = ({
  experience,
  allExperiences = [],
  onBack,
  onSelectRelated,
  onHelpfulVote,
}) => {
  // Chat state for AI Prep Assistant
  const [messages, setMessages] = useState<PrepAssistantMessage[]>([
    {
      id: 'msg-0',
      sender: 'ai',
      text: `Hello! I'm your AI Prep Assistant for ${experience.companyName} (${experience.role}). Ask me anything about how to prepare for Round 1 to HR, or questions about post-joining culture!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Recommendations state
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [recsLoading, setRecsLoading] = useState(false);

  // Fetch AI Recommendations on mount
  useEffect(() => {
    let isMounted = true;
    const fetchRecommendations = async () => {
      setRecsLoading(true);
      try {
        const res = await fetch('/api/ai/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ currentExpId: experience.id })
        });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data.recommendations) && data.recommendations.length > 0) {
            setRecommendations(data.recommendations);
            setRecsLoading(false);
            return;
          }
        }
      } catch {
        // Handle fetch errors gracefully with fallback
      }

      if (isMounted) {
        const otherExps = allExperiences.filter((e) => e.id !== experience.id);
        const sameCategory = otherExps.filter((e) => e.industryCategory === experience.industryCategory);
        const chosen = sameCategory.length >= 2 ? sameCategory.slice(0, 2) : otherExps.slice(0, 2);
        const fallbacks = chosen.map((exp) => ({
          ...exp,
          aiReason: exp.industryCategory === experience.industryCategory
            ? `Similar ${exp.industryCategory} interview process with candidate insights.`
            : `Contrasting perspective in ${exp.industryCategory}.`
        }));
        setRecommendations(fallbacks);
        setRecsLoading(false);
      }
    };

    fetchRecommendations();
    return () => {
      isMounted = false;
    };
  }, [experience.id, experience.industryCategory, allExperiences]);

  // Handle AI Prep Assistant Query
  const handleAskAI = async (queryToAsk?: string) => {
    const question = queryToAsk || inputQuery.trim();
    if (!question || aiLoading) return;

    const userMsg: PrepAssistantMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryToAsk) setInputQuery('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/prep-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experienceId: experience.id,
          userQuestion: question,
        })
      });

      const data = await res.json();
      const aiMsg: PrepAssistantMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer || 'I evaluated this interview experience to assist your prep.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Apologies, I encountered an issue connecting to the AI assistant. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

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

  return (
    <div className="max-w-5xl mx-auto pb-16 space-y-8 animate-in fade-in duration-200">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl border app-border app-surface hover:app-surface-subtle transition-all flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Feed</span>
        </button>

        <button
          onClick={() => onHelpfulVote(experience.id)}
          className="px-4 py-2 rounded-xl border app-border app-surface hover:border-indigo-400 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95"
        >
          <ThumbsUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Found Helpful ({experience.helpfulCount || 0})</span>
        </button>
      </div>

      {/* Main Experience Header Banner */}
      <div className="app-surface border app-border rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b app-border">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full app-surface-subtle border app-border text-xs font-bold text-slate-700 dark:text-slate-300">
                {experience.industryCategory}
              </span>
              {experience.isVerified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                  Verified Candidate
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              {experience.companyName}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
              {experience.role}
            </p>

            {/* Structured Salary CTC Stat */}
            {experience.salary && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <span>💰 Total Package / CTC: <strong>{experience.salary}</strong></span>
              </div>
            )}

            <p className="text-xs app-text-muted mt-2">
              Submitted by <strong>{experience.userName || 'Candidate'}</strong> ({experience.candidateBackground})
            </p>
          </div>

          {/* Verdict Highlight Card */}
          <div className="flex flex-col items-start md:items-end gap-2 p-4 rounded-2xl app-surface-subtle border app-border">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Post-Joining Verdict
            </span>
            <div className={`verdict-pill text-sm ${getVerdictClass(experience.verdict)}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>{experience.verdict}</span>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300 mt-1">
              <span>Outcome: <strong className="text-slate-900 dark:text-white">{experience.outcome}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                Difficulty: 
                <span className="font-bold text-amber-500">{experience.difficultyRating}/5</span>
              </span>
            </div>
          </div>
        </div>

        {/* AI TL;DR Summary if available */}
        {experience.aiSummary && (
          <div className="mt-6 p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-indigo-950 dark:text-indigo-200 leading-relaxed flex-1">
              <div className="flex items-center justify-between mb-1">
                <strong className="text-indigo-900 dark:text-indigo-300 font-bold">
                  AI Executive Summary
                </strong>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  ✨ AI-generated
                </span>
              </div>
              {experience.aiSummary}
            </div>
          </div>
        )}
      </div>

      {/* Grid Layout: Left Column = Rounds & Prep Tips, Right Column = Post-Joining Reality */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Round-by-Round Interview Breakdown */}
          <div className="app-surface border app-border rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Round-by-Round Interview Breakdown
              </h2>
            </div>

            <div className="space-y-6">
              {experience.interviewRounds.map((round, index) => (
                <div
                  key={round.id || index}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border app-border space-y-3 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-600 text-white">
                      {round.roundName}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Step {index + 1} of {experience.interviewRounds.length}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {round.description}
                  </p>

                  {/* Questions Asked */}
                  {round.questionsAsked && round.questionsAsked.length > 0 && (
                    <div className="pt-2 border-t app-border">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Actual Questions & Topics Asked:</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                        {round.questionsAsked.map((q, qIdx) => (
                          <li key={qIdx} className="flex items-start gap-2 bg-slate-200/70 dark:bg-slate-800 p-2.5 rounded-xl border app-border font-mono text-[11px]">
                            <span className="text-indigo-500 font-bold shrink-0">Q{qIdx + 1}.</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Preparation Tips from Candidate */}
          <div className="app-surface border app-border rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Preparation Strategy & Tips
              </h2>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              "{experience.prepTips}"
            </div>
          </div>

          {/* AI FEATURE 1: AI Interview Prep Assistant Chat Box */}
          <div className="app-surface border-2 border-indigo-500/30 dark:border-indigo-500/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-3 border-b app-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    AI Interview Prep Assistant
                  </h3>
                  <p className="text-[11px] app-text-muted">
                    Grounded on {experience.companyName}'s exact questions & tips
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Gemini 3.6 Flash
              </span>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap items-center gap-1.5 mb-4">
              <button
                onClick={() => handleAskAI(`What should I focus on most for the technical round at ${experience.companyName}?`)}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium transition-colors"
              >
                💡 Technical Round Focus?
              </button>
              <button
                onClick={() => handleAskAI(`How can I answer the project architecture questions at ${experience.companyName}?`)}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium transition-colors"
              >
                🛠️ How to explain project?
              </button>
              <button
                onClick={() => handleAskAI(`Is ${experience.companyName} really worth joining for a fresher? Summarize post-joining reality.`)}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium transition-colors"
              >
                🏢 Work Culture & Salary Truth?
              </button>
            </div>

            {/* Chat Conversation Scroll Area */}
            <div className="max-h-80 overflow-y-auto space-y-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border app-border mb-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white font-medium rounded-br-none'
                        : 'app-surface border app-border text-slate-800 dark:text-slate-200 rounded-bl-none shadow-sm'
                    }`}
                  >
                    <div className="text-[10px] opacity-75 mb-1 font-mono">
                      {msg.sender === 'user' ? 'You' : 'AI Assistant'} • {msg.timestamp}
                    </div>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}

              {aiLoading && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2 animate-pulse">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
                    <span>Analyzing experience details and drafting answer...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Question Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskAI();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder={`Ask AI about preparing for ${experience.companyName}...`}
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={aiLoading || !inputQuery.trim()}
                className="px-4 py-2.5 rounded-xl app-btn-primary font-bold text-xs flex items-center gap-1.5 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>

        </div>

        {/* Right Column (4 cols) — Post-Joining Feedback & AI Recommender */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* THE KEY DIFFERENTIATOR: Post-Joining Reality Section */}
          <div className="app-surface border-2 border-emerald-500/30 dark:border-emerald-500/40 rounded-3xl p-6 shadow-md space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Post-Joining Reality
                </h2>
              </div>
              <p className="text-[11px] app-text-muted mt-0.5">
                The unique differentiator — what working here is actually like.
              </p>
            </div>

            {/* Verdict Badge */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border app-border text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Candidate's Final Verdict
              </span>
              <div className={`inline-flex px-4 py-1.5 rounded-full text-xs font-bold ${getVerdictClass(experience.verdict)}`}>
                {experience.verdict}
              </div>
            </div>

            {/* Benefits Provided */}
            {experience.benefits.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Benefits & Perks
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {experience.benefits.map((b, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-medium"
                    >
                      ✓ {b}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Honest Pros */}
            {experience.pros.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Honest Pros</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {experience.pros.map((p, idx) => (
                    <li key={idx} className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px]">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Honest Cons */}
            {experience.cons.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Honest Cons</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {experience.cons.map((c, idx) => (
                    <li key={idx} className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px]">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* AI FEATURE 3: AI Similar-Experience Recommender */}
          <div className="app-surface border app-border rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                AI Similar Experiences
              </h3>
            </div>

            {recsLoading ? (
              <div className="py-6 text-center text-xs app-text-muted animate-pulse">
                Finding AI similar recommendations...
              </div>
            ) : recommendations.length === 0 ? (
              <p className="text-xs app-text-muted">No similar experiences found yet.</p>
            ) : (
              <div className="space-y-3">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    onClick={() => onSelectRelated(rec)}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border app-border hover:border-indigo-400 transition-all cursor-pointer group space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs group-hover:text-indigo-600 text-slate-900 dark:text-white">
                        {rec.companyName}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getVerdictClass(rec.verdict)}`}>
                        {rec.verdict}
                      </span>
                    </div>

                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {rec.role}
                    </p>

                    {/* AI Reasoning Tag */}
                    <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[10px] text-indigo-900 dark:text-indigo-200 flex items-start gap-1">
                      <Sparkles className="w-3 h-3 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{rec.aiReason || 'Related candidate career match.'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
