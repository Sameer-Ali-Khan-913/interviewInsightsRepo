import React, { useState, useEffect } from 'react';
import { 
  AccentTheme, FilterState, InterviewExperience, 
  ThemeMode, User 
} from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { ExperienceCard } from './components/ExperienceCard';
import { ExperienceDetailView } from './components/ExperienceDetailView';
import { SubmitExperienceView } from './components/SubmitExperienceView';
import { AuthModal } from './components/AuthModal';
import { EmptyStateAnimation } from './components/EmptyStateAnimation';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { Compass, PlusCircle, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

export default function App() {
  // -------------------------------------------------------------------
  // THEMED & ACCENT STATE
  // -------------------------------------------------------------------
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedMode = localStorage.getItem('il_mode') as ThemeMode;
    if (savedMode === 'dark' || savedMode === 'light') return savedMode;
    return 'dark';
  });

  const [accent, setAccent] = useState<AccentTheme>(() => {
    return (localStorage.getItem('il_accent') as AccentTheme) || 'ocean';
  });

  // Apply Theme to DOM
  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    root.setAttribute('data-accent', accent);

    localStorage.setItem('il_mode', mode);
    localStorage.setItem('il_accent', accent);
  }, [mode, accent]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // -------------------------------------------------------------------
  // AUTH STATE
  // -------------------------------------------------------------------
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('il_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem('il_user');
    return !saved;
  });
  const [authModalTitle, setAuthModalTitle] = useState<string>('Sign In to InterviewLens');
  const [pendingTab, setPendingTab] = useState<'submit' | null>(null);

  const handleOpenAuth = (title = 'Sign In to Publish Experience', targetTab: 'submit' | null = 'submit') => {
    setAuthModalTitle(title);
    setPendingTab(targetTab);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('il_user', JSON.stringify(user));
    if (pendingTab) {
      setActiveTab(pendingTab);
      setPendingTab(null);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('il_user');
  };

  // -------------------------------------------------------------------
  // NAVIGATION & VIEW STATE
  // -------------------------------------------------------------------
  const [activeTab, setActiveTab] = useState<'feed' | 'submit' | 'detail'>('feed');
  const [selectedExperience, setSelectedExperience] = useState<InterviewExperience | null>(null);

  // -------------------------------------------------------------------
  // FEED FILTERS & DATA
  // -------------------------------------------------------------------
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    verdict: 'All',
    outcome: 'All',
    verifiedOnly: false,
    mySubmissions: false,
    sortBy: 'recent'
  });

  const [experiences, setExperiences] = useState<InterviewExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch Feed Data
  const fetchExperiences = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category !== 'All') params.append('category', filters.category);
      if (filters.verdict !== 'All') params.append('verdict', filters.verdict);
      if (filters.outcome !== 'All') params.append('outcome', filters.outcome);
      if (filters.verifiedOnly) params.append('verifiedOnly', 'true');
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.mySubmissions && currentUser) params.append('userId', currentUser.id);

      const res = await fetch(`/api/experiences?${params.toString()}`);
      const data = await res.json();

      if (res.ok && data.experiences) {
        setExperiences(data.experiences);
      } else {
        setError('Failed to load experiences feed.');
      }
    } catch (err) {
      setError('Network connection error while fetching interview experiences.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, [filters, currentUser]);

  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      verdict: 'All',
      outcome: 'All',
      verifiedOnly: false,
      mySubmissions: false,
      sortBy: 'recent'
    });
  };

  // Upvote / Helpful Handler
  const handleHelpfulVote = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    try {
      const res = await fetch(`/api/experiences/${id}/vote`, { method: 'POST' });
      const updated = await res.json();

      if (res.ok && updated) {
        setExperiences((prev) =>
          prev.map((item) => (item.id === id ? { ...item, helpfulCount: updated.helpfulCount } : item))
        );

        if (selectedExperience && selectedExperience.id === id) {
          setSelectedExperience((prev) => prev ? { ...prev, helpfulCount: updated.helpfulCount } : null);
        }
      }
    } catch (err) {
      console.error('Error voting helpful:', err);
    }
  };

  // Open Detail View
  const handleSelectExperience = (exp: InterviewExperience) => {
    setSelectedExperience(exp);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // After submitting a new experience
  const handleSubmitSuccess = async (newId: string) => {
    await fetchExperiences();
    try {
      const res = await fetch(`/api/experiences/${newId}`);
      if (res.ok) {
        const newExp = await res.json();
        setSelectedExperience(newExp);
        setActiveTab('detail');
        return;
      }
    } catch (e) {}
    setActiveTab('feed');
  };

  return (
    <div className="min-h-screen app-bg app-text-main flex flex-col font-sans selection:bg-indigo-500 selection:text-white transition-colors duration-250">
      
      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        mode={mode}
        accent={accent}
        onNavigate={(tab) => {
          setActiveTab(tab);
          if (tab === 'feed') setSelectedExperience(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAuth={() => handleOpenAuth('Sign In to Publish Experience', 'submit')}
        onLogout={handleLogout}
        onToggleMode={toggleMode}
        onSelectAccent={setAccent}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        
        {/* VIEW 1: HOME FEED */}
        {activeTab === 'feed' && (
          <div className="space-y-6">
            
            {/* Landing Hero Section */}
            <HeroSection
              totalCount={experiences.length}
              onBrowse={() => {
                const el = document.getElementById('feed-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSubmit={() => {
                if (!currentUser) {
                  handleOpenAuth('Sign In to Publish Experience', 'submit');
                } else {
                  setActiveTab('submit');
                }
              }}
            />

            <div id="feed-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT SIDEBAR: Search, Filters & Shortcuts (4 cols) */}
              <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
                <FilterBar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onReset={handleResetFilters}
                  totalResults={experiences.length}
                />

                {/* Popular Trending Companies Shortcuts */}
                <div className="app-surface border app-border rounded-2xl p-4 shadow-sm">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center justify-between">
                    <span>Popular Company Insights</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant', 'Amazon', 'Startup'].map((comp) => (
                      <button
                        key={comp}
                        onClick={() => handleFilterChange({ search: comp })}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                          filters.search.toLowerCase() === comp.toLowerCase()
                            ? 'bg-indigo-600 text-white font-bold shadow-sm'
                            : 'app-surface-subtle border app-border text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {comp}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trust & Community Metrics Widget */}
                <div className="app-surface border app-border rounded-2xl p-4 shadow-sm bg-gradient-to-br from-indigo-50/50 via-slate-50 to-cyan-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/80">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="text-xs font-bold app-text-main">Verified Platform Trust</span>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    Over 84% of candidate submissions contain actual DSA code snippets, pseudocode questions, and verified offer letters.
                  </p>
                </div>
              </div>

              {/* RIGHT MAIN CONTENT AREA: Feed Stream (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* Active Filter Bar & Feed Controls */}
                <div className="app-surface border app-border rounded-2xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-indigo-500" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      Showing {experiences.length} Experience Records
                    </span>
                    {filters.search && (
                      <span className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-md font-semibold">
                        "{filters.search}"
                      </span>
                    )}
                  </div>

                  {/* Reset Filters Shortcut if active */}
                  {(filters.search || filters.category !== 'All' || filters.verdict !== 'All' || filters.verifiedOnly) && (
                    <button
                      onClick={handleResetFilters}
                      className="text-xs text-rose-600 dark:text-rose-400 font-semibold hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>

                {/* Feed Cards List / Grid */}
                {loading ? (
                  <LoadingSkeleton />
                ) : error ? (
                  <div className="app-surface border border-rose-200 dark:border-rose-900 rounded-2xl p-8 text-center max-w-md mx-auto my-12 space-y-3">
                    <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
                    <h3 className="font-bold text-slate-900 dark:text-white">Unable to load feed</h3>
                    <p className="text-xs app-text-muted">{error}</p>
                    <button
                      onClick={fetchExperiences}
                      className="px-4 py-2 rounded-xl app-btn-primary font-bold text-xs"
                    >
                      Retry
                    </button>
                  </div>
                ) : experiences.length === 0 ? (
                  <EmptyStateAnimation
                    filters={filters}
                    onResetFilters={handleResetFilters}
                    onSelectSearchQuick={(query) => handleFilterChange({ search: query })}
                    onSubmitNew={() => {
                      if (!currentUser) {
                        setIsAuthModalOpen(true);
                      } else {
                        setActiveTab('submit');
                      }
                    }}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {experiences.map((exp) => (
                      <ExperienceCard
                        key={exp.id}
                        experience={exp}
                        onSelect={handleSelectExperience}
                        onHelpfulVote={handleHelpfulVote}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* VIEW 2: EXPERIENCE DETAIL VIEW */}
        {activeTab === 'detail' && selectedExperience && (
          <ExperienceDetailView
            experience={selectedExperience}
            allExperiences={experiences}
            onBack={() => {
              setActiveTab('feed');
              setSelectedExperience(null);
            }}
            onSelectRelated={(exp) => {
              setSelectedExperience(exp);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onHelpfulVote={handleHelpfulVote}
          />
        )}

        {/* VIEW 3: SUBMIT EXPERIENCE FORM */}
        {activeTab === 'submit' && (
          <SubmitExperienceView
            currentUser={currentUser}
            onBack={() => setActiveTab('feed')}
            onSuccess={handleSubmitSuccess}
            onOpenAuth={() => handleOpenAuth('Sign In to Publish Experience', 'submit')}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t app-border bg-white dark:bg-slate-900 text-xs app-text-muted py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 dark:text-white">Interview Insights</span>
            <span>— The Before Interview & After Joining Reality Platform</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>Powered by Gemini 3.6 Flash</span>
            <span>•</span>
            <span>Hackathon MVP</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        title={authModalTitle}
      />
    </div>
  );
}
