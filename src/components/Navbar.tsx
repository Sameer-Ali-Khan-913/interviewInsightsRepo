import React from 'react';
import { Compass, PlusCircle, User as UserIcon, LogOut, ShieldCheck, Menu, X } from 'lucide-react';
import { AccentTheme, ThemeMode, User } from '../types';
import { ThemePicker } from './ThemePicker';

interface NavbarProps {
  currentUser: User | null;
  activeTab: 'feed' | 'submit' | 'detail';
  mode: ThemeMode;
  accent: AccentTheme;
  onNavigate: (tab: 'feed' | 'submit') => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onToggleMode: () => void;
  onSelectAccent: (accent: AccentTheme) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeTab,
  mode,
  accent,
  onNavigate,
  onOpenAuth,
  onLogout,
  onToggleMode,
  onSelectAccent,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b app-border app-surface/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0" onClick={() => onNavigate('feed')}>
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105 shrink-0">
            <Compass className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-extrabold text-base sm:text-lg md:text-xl tracking-tight brand-gradient font-display whitespace-nowrap">
                Interview Insights
              </span>
            </div>
            <p className="text-[11px] app-text-muted hidden lg:block font-sans font-medium truncate max-w-xs xl:max-w-md">
              Real Questions • Round Breakdown • Post-Joining Reality
            </p>
          </div>
        </div>

        {/* Desktop & Laptop Navigation Links (Visible on Laptop, Tablet & Desktop - md and up) */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-3">
          <button
            onClick={() => onNavigate('feed')}
            className={`px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'feed'
                ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 shadow-xs'
                : 'app-surface border app-border app-text-muted hover:app-text-main hover:app-surface-subtle'
            }`}
          >
            <Compass className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="whitespace-nowrap">Browse Feed</span>
          </button>

          <button
            onClick={() => {
              if (!currentUser) {
                onOpenAuth();
              } else {
                onNavigate('submit');
              }
            }}
            className={`px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'submit'
                ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 shadow-xs'
                : 'app-surface border app-border text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="whitespace-nowrap">Share Experience</span>
          </button>

          {/* Theme Picker inline on Laptop / Desktop */}
          <div className="pl-0.5 sm:pl-1">
            <ThemePicker
              mode={mode}
              accent={accent}
              onToggleMode={onToggleMode}
              onSelectAccent={onSelectAccent}
            />
          </div>

          {/* User Section */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 sm:gap-2 pl-1 sm:pl-2 border-l app-border">
              <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border app-border app-surface-subtle whitespace-nowrap">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-semibold app-text-main max-w-[90px] sm:max-w-none truncate">{currentUser.name}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" title="Verified Demo User" />
              </div>

              <button
                onClick={onLogout}
                className="p-1.5 sm:p-2 rounded-xl border app-border hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold transition-colors shrink-0"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold app-btn-primary flex items-center gap-1.5 shadow-xs whitespace-nowrap"
            >
              <UserIcon className="w-4 h-4 shrink-0" />
              <span>Sign In</span>
            </button>
          )}
        </div>

        {/* Mobile Hamburger Toggle (Visible ONLY on small mobile screens - under md) */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="px-3.5 py-2 rounded-xl border app-border text-slate-800 dark:text-slate-100 app-surface hover:app-surface-subtle transition-all active:scale-95 flex items-center gap-2 shadow-xs"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-500" /> : <Menu className="w-5 h-5 text-indigo-500" />}
            <span className="text-xs font-bold app-text-main">Menu</span>
          </button>
        </div>
      </div>

      {/* Unified Hamburger Menu Dropdown / Drawer (Mobile ONLY - under md) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b app-border bg-white/98 dark:bg-slate-900/98 backdrop-blur-md p-4 sm:p-5 shadow-2xl animate-in slide-in-from-top-2 duration-150">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Primary Action Tabs */}
            <div className="space-y-2 md:col-span-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
                Navigation
              </div>
              <button
                onClick={() => {
                  onNavigate('feed');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                  activeTab === 'feed'
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs'
                    : 'app-surface border app-border app-text-muted hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Compass className="w-4 h-4 text-indigo-500" />
                <span>Browse Feed</span>
              </button>

              <button
                onClick={() => {
                  if (!currentUser) {
                    onOpenAuth();
                  } else {
                    onNavigate('submit');
                  }
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                  activeTab === 'submit'
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-xs'
                    : 'app-surface border app-border text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40'
                }`}
              >
                <PlusCircle className="w-4 h-4 text-indigo-500" />
                <span>Share Experience</span>
              </button>
            </div>

            {/* Appearance & Theme Picker Box */}
            <div className="space-y-2 md:col-span-1 p-3 rounded-2xl app-surface border app-border">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Appearance & Theme
              </div>
              <p className="text-[11px] app-text-muted">
                Switch between Light/Dark mode and choose your accent color palette.
              </p>
              <div className="pt-1">
                <ThemePicker
                  mode={mode}
                  accent={accent}
                  onToggleMode={onToggleMode}
                  onSelectAccent={onSelectAccent}
                />
              </div>
            </div>

            {/* User Profile / Account Section */}
            <div className="space-y-2 md:col-span-1 p-3 rounded-2xl app-surface border app-border flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Account Status
                </div>
                {currentUser ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                        {currentUser.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-xs font-bold app-text-main flex items-center gap-1">
                          {currentUser.name}
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        </div>
                        <div className="text-[10px] app-text-muted">{currentUser.email || 'Verified Candidate'}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] app-text-muted">
                    Sign in to post verified interview insights and save bookmarks.
                  </p>
                )}
              </div>

              <div className="pt-2">
                {currentUser ? (
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2 px-3 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onOpenAuth();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-bold app-btn-primary flex items-center justify-center gap-2 shadow-xs"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span>Sign In / Demo</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
