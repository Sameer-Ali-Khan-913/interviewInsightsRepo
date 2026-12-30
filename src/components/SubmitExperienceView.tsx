import React, { useState } from 'react';
import { 
  ArrowLeft, Plus, Trash2, Sparkles, Send, CheckCircle, 
  Building2, HelpCircle, AlertCircle, ShieldAlert 
} from 'lucide-react';
import { IndustryCategory, InterviewRound, Outcome, User, Verdict } from '../types';

interface SubmitExperienceViewProps {
  currentUser: User | null;
  onBack: () => void;
  onSuccess: (newId: string) => void;
  onOpenAuth: () => void;
}

export const SubmitExperienceView: React.FC<SubmitExperienceViewProps> = ({
  currentUser,
  onBack,
  onSuccess,
  onOpenAuth,
}) => {
  // Form State
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [industryCategory, setIndustryCategory] = useState<IndustryCategory>('IT');
  const [candidateBackground, setCandidateBackground] = useState('');
  const [salary, setSalary] = useState('');
  
  // Rounds State
  const [rounds, setRounds] = useState<InterviewRound[]>([
    {
      id: 'r-1',
      roundName: 'Round 1: Online Assessment',
      description: 'Covered aptitude, logical reasoning, and 2 DSA coding problems.',
      questionsAsked: ['Two-pointer subarray problem', 'Aptitude shortcuts']
    },
    {
      id: 'r-2',
      roundName: 'Round 2: Technical Interview',
      description: 'In-depth questions on OOP pillars, database queries, and final year project walkthrough.',
      questionsAsked: ['Explain Abstraction vs Interface in Java', 'Walkthrough of project architecture']
    }
  ]);

  const [prepTips, setPrepTips] = useState('');
  const [difficultyRating, setDifficultyRating] = useState<number>(3);
  const [outcome, setOutcome] = useState<Outcome>('Selected');
  const [verdict, setVerdict] = useState<Verdict>('Worth Joining');
  
  // Benefits, Pros, Cons
  const [benefitInput, setBenefitInput] = useState('');
  const [benefits, setBenefits] = useState<string[]>([
    'Structured fresher training program',
    'Subsidized health insurance',
    'Hybrid WFH policy'
  ]);

  const [proInput, setProInput] = useState('');
  const [pros, setPros] = useState<string[]>([
    'Great supportive team culture',
    'Good brand value for early career'
  ]);

  const [conInput, setConInput] = useState('');
  const [cons, setCons] = useState<string[]>([
    'Initial project allocation depends on business unit demand'
  ]);

  // AI Summary State
  const [aiSummary, setAiSummary] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Add / Remove Round
  const addRound = () => {
    setRounds([
      ...rounds,
      {
        id: `r-${Date.now()}`,
        roundName: `Round ${rounds.length + 1}: Technical / HR`,
        description: '',
        questionsAsked: []
      }
    ]);
  };

  const removeRound = (index: number) => {
    setRounds(rounds.filter((_, i) => i !== index));
  };

  const updateRound = (index: number, field: keyof InterviewRound, value: any) => {
    const updated = [...rounds];
    updated[index] = { ...updated[index], [field]: value };
    setRounds(updated);
  };

  const addQuestionToRound = (roundIndex: number, question: string) => {
    if (!question.trim()) return;
    const updated = [...rounds];
    updated[roundIndex].questionsAsked.push(question.trim());
    setRounds(updated);
  };

  const removeQuestionFromRound = (roundIndex: number, qIndex: number) => {
    const updated = [...rounds];
    updated[roundIndex].questionsAsked = updated[roundIndex].questionsAsked.filter((_, i) => i !== qIndex);
    setRounds(updated);
  };

  // Benefit / Pro / Con tag helpers
  const handleAddTag = (
    type: 'benefit' | 'pro' | 'con',
    val: string,
    setVal: React.Dispatch<React.SetStateAction<string>>,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (val.trim() && !list.includes(val.trim())) {
      setList([...list, val.trim()]);
      setVal('');
    }
  };

  const handleRemoveTag = (
    index: number,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList(list.filter((_, i) => i !== index));
  };

  // AI Auto-Summarize & Verdict Suggestion
  const handleGenerateAISummary = async () => {
    if (!companyName || !role) {
      setError('Please fill in Company Name and Role first before asking AI to summarize.');
      return;
    }

    setAiLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          role,
          rounds,
          prepTips,
          pros,
          cons,
          benefits
        })
      });

      const data = await res.json();
      if (data.summary) {
        setAiSummary(data.summary);
      }
      if (data.suggestedVerdict) {
        setVerdict(data.suggestedVerdict);
      }
    } catch (err) {
      setError('Failed to generate AI summary. You can still submit manually.');
    } finally {
      setAiLoading(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (!companyName.trim() || !role.trim() || !candidateBackground.trim()) {
      setError('Please fill in Company Name, Role, and Candidate Background.');
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        userId: currentUser.id,
        userName: currentUser.name,
        companyName,
        role,
        industryCategory,
        candidateBackground,
        salary,
        interviewRounds: rounds,
        prepTips,
        difficultyRating,
        outcome,
        verdict,
        benefits,
        pros,
        cons,
        aiSummary
      };

      const res = await fetch('/api/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to submit experience.');
      } else {
        onSuccess(data.id);
      }
    } catch (err) {
      setError('Network error submitting experience.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-16 space-y-6 animate-in fade-in duration-200">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-3.5 py-2 rounded-xl border app-border app-surface hover:app-surface-subtle transition-colors flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Feed</span>
        </button>

        {!currentUser && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 text-amber-800 dark:text-amber-200 text-xs">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>Sign in required to publish</span>
            <button
              onClick={onOpenAuth}
              className="font-bold underline ml-1 text-indigo-600 dark:text-indigo-400"
            >
              Sign In
            </button>
          </div>
        )}
      </div>

      {/* Main Submission Form */}
      <form onSubmit={handleSubmit} className="app-surface border app-border rounded-3xl p-6 sm:p-8 shadow-xl space-y-8">
        
        {/* Form Title Header */}
        <div className="border-b app-border pb-4">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Share Your Interview & Post-Joining Experience
          </h1>
          <p className="text-xs app-text-muted mt-1">
            Help future candidates prepare for the interview bar AND know the true work culture reality after joining.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Basic Information */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            1. Company & Role Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Company Name *</label>
              <input
                type="text"
                placeholder="e.g. TCS, Infosys, Tata Steel, HDFC"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Role / Designation *</label>
              <input
                type="text"
                placeholder="e.g. NQT Digital Fresher, SP/DSE, Software Engineer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Industry Sector *</label>
              <select
                value={industryCategory}
                onChange={(e) => setIndustryCategory(e.target.value as IndustryCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="IT">IT</option>
                <option value="Non-IT">Non-IT</option>
                <option value="Medical/Healthcare">Medical/Healthcare</option>
                <option value="Government/PSU">Government/PSU</option>
                <option value="Core Engineering">Core Engineering</option>
                <option value="Finance/Banking">Finance/Banking</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Candidate Background *</label>
              <input
                type="text"
                placeholder="e.g. Final-year B.Tech CSE student"
                value={candidateBackground}
                onChange={(e) => setCandidateBackground(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Salary / CTC Package</label>
              <input
                type="text"
                placeholder="e.g. 7.5 LPA, 12 LPA, $140,000"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Round-by-Round Breakdown */}
        <div className="space-y-4 pt-4 border-t app-border">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              2. Round-by-Round Breakdown
            </h2>
            <button
              type="button"
              onClick={addRound}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center gap-1 hover:bg-indigo-100 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Round</span>
            </button>
          </div>

          <div className="space-y-4">
            {rounds.map((round, rIndex) => (
              <div key={round.id || rIndex} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border app-border space-y-3 relative">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={round.roundName}
                    onChange={(e) => updateRound(rIndex, 'roundName', e.target.value)}
                    placeholder="Round Title (e.g. Round 1: Online Aptitude + Coding)"
                    className="flex-1 font-bold text-xs px-3 py-1.5 rounded-lg border app-border app-surface"
                  />
                  {rounds.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRound(rIndex)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <textarea
                  rows={2}
                  value={round.description}
                  onChange={(e) => updateRound(rIndex, 'description', e.target.value)}
                  placeholder="Describe what was tested in this round (e.g., covered OOP pillars, DSA two-pointer, HR fit)..."
                  className="w-full px-3 py-2 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                {/* Question Tags Builder */}
                <div>
                  <div className="text-[11px] font-semibold app-text-muted mb-1">Specific Questions Asked:</div>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      id={`q-input-${rIndex}`}
                      placeholder="Add specific question topic (e.g. Explain Abstract Class vs Interface)..."
                      className="flex-1 px-3 py-1.5 rounded-lg border app-border app-surface text-xs"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const val = (e.target as HTMLInputElement).value;
                          addQuestionToRound(rIndex, val);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const input = document.getElementById(`q-input-${rIndex}`) as HTMLInputElement;
                        if (input && input.value) {
                          addQuestionToRound(rIndex, input.value);
                          input.value = '';
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold"
                    >
                      Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {round.questionsAsked.map((q, qIdx) => (
                      <span key={qIdx} className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border app-border text-[11px] flex items-center gap-1 font-mono">
                        <span>Q: {q}</span>
                        <button
                          type="button"
                          onClick={() => removeQuestionFromRound(rIndex, qIdx)}
                          className="text-rose-500 hover:text-rose-700 ml-1 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Prep Tips & Difficulty */}
        <div className="space-y-4 pt-4 border-t app-border">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            3. Preparation Strategy & Outcome
          </h2>

          <div>
            <label className="block text-xs font-semibold app-text-muted mb-1">Preparation Tips for Candidates</label>
            <textarea
              rows={3}
              placeholder="e.g. Practice OOP concepts until you can explain them with real code examples; revise pseudocode logic-tracing..."
              value={prepTips}
              onChange={(e) => setPrepTips(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">
                Difficulty Rating (1 = Easy, 5 = Very Hard): <strong className="text-indigo-600">{difficultyRating}/5</strong>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={difficultyRating}
                onChange={(e) => setDifficultyRating(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold app-text-muted mb-1">Interview Outcome</label>
              <select
                value={outcome}
                onChange={(e) => setOutcome(e.target.value as Outcome)}
                className="w-full px-3.5 py-2.5 rounded-xl border app-border app-surface text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Selected">Selected</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="In Process">In Process</option>
                <option value="Not Selected">Not Selected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: KEY DIFFERENTIATOR — Post-Joining Reality */}
        <div className="space-y-4 pt-4 border-t border-emerald-500/30">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              <span>4. Post-Joining Reality (The Differentiator)</span>
            </h2>

            {/* AI Auto-Summarize & Verdict Suggestion Button */}
            <button
              type="button"
              onClick={handleGenerateAISummary}
              disabled={aiLoading}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:opacity-90 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{aiLoading ? 'AI Analyzing...' : 'AI Auto-Summarize & Suggest Verdict'}</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold app-text-muted mb-1">Overall Post-Joining Verdict *</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Worth Joining', 'Mixed', 'Not Worth Joining'] as Verdict[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVerdict(v)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    verdict === v
                      ? v === 'Worth Joining'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                        : v === 'Not Worth Joining'
                        ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                        : 'bg-amber-500 text-white border-amber-500 shadow-md'
                      : 'app-surface border-slate-200 dark:border-slate-800 app-text-muted'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* AI Generated Summary Output Box */}
          {aiSummary && (
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs leading-relaxed space-y-1">
              <div className="flex items-center gap-1 font-bold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>AI Generated TL;DR Summary:</span>
              </div>
              <p className="text-slate-800 dark:text-slate-200">{aiSummary}</p>
            </div>
          )}

          {/* Benefits Tags */}
          <div>
            <label className="block text-xs font-semibold app-text-muted mb-1">Benefits & Perks Provided</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="e.g. Structured onboarding, Hybrid WFH policy, Mysore campus training..."
                value={benefitInput}
                onChange={(e) => setBenefitInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag('benefit', benefitInput, setBenefitInput, benefits, setBenefits);
                  }
                }}
                className="flex-1 px-3 py-2 rounded-xl border app-border app-surface text-xs"
              />
              <button
                type="button"
                onClick={() => handleAddTag('benefit', benefitInput, setBenefitInput, benefits, setBenefits)}
                className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold"
              >
                Add Benefit
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {benefits.map((b, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 text-[11px] font-medium flex items-center gap-1">
                  <span>✓ {b}</span>
                  <button type="button" onClick={() => handleRemoveTag(idx, benefits, setBenefits)} className="text-rose-500 font-bold ml-1">×</button>
                </span>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Honest Pros</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. High job stability, good training..."
                  value={proInput}
                  onChange={(e) => setProInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag('pro', proInput, setProInput, pros, setPros);
                    }
                  }}
                  className="flex-1 px-3 py-2 rounded-xl border app-border app-surface text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag('pro', proInput, setProInput, pros, setPros)}
                  className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold"
                >
                  Add Pro
                </button>
              </div>

              <div className="space-y-1">
                {pros.map((p, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] flex items-center justify-between">
                    <span>{p}</span>
                    <button type="button" onClick={() => handleRemoveTag(idx, pros, setPros)} className="text-rose-500 font-bold">×</button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-600 dark:text-rose-400 mb-1">Honest Cons</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Slower salary growth, random allocation..."
                  value={conInput}
                  onChange={(e) => setConInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag('con', conInput, setConInput, cons, setCons);
                    }
                  }}
                  className="flex-1 px-3 py-2 rounded-xl border app-border app-surface text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag('con', conInput, setConInput, cons, setCons)}
                  className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold"
                >
                  Add Con
                </button>
              </div>

              <div className="space-y-1">
                {cons.map((c, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] flex items-center justify-between">
                    <span>{c}</span>
                    <button type="button" onClick={() => handleRemoveTag(idx, cons, setCons)} className="text-rose-500 font-bold">×</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t app-border flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl border app-border text-xs font-semibold text-slate-600 hover:app-surface-subtle"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl app-btn-primary font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Publishing...' : 'Publish Experience'}</span>
          </button>
        </div>

      </form>
    </div>
  );
};
