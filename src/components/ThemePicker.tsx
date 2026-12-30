import React from 'react';
import { Sun, Moon, Palette, Check } from 'lucide-react';
import { AccentTheme, ThemeMode } from '../types';

interface ThemePickerProps {
  mode: ThemeMode;
  accent: AccentTheme;
  onToggleMode: () => void;
  onSelectAccent: (accent: AccentTheme) => void;
}

export const ThemePicker: React.FC<ThemePickerProps> = ({
  mode,
  accent,
  onToggleMode,
  onSelectAccent,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const accents: { id: AccentTheme; name: string; primary: string; secondary: string }[] = [
    { id: 'signal', name: 'Signal', primary: '#1F5F4A', secondary: '#D97B3F' },
    { id: 'ocean', name: 'Ocean', primary: '#0E7490', secondary: '#EF6C4D' },
    { id: 'aurora', name: 'Aurora', primary: '#6D28D9', secondary: '#F59E0B' },
    { id: 'sunset', name: 'Sunset', primary: '#ea580c', secondary: '#e11d48' },
    { id: 'emerald', name: 'Emerald', primary: '#059669', secondary: '#0d9488' },
    { id: 'violet', name: 'Violet', primary: '#7c3aed', secondary: '#ec4899' },
  ];

  const currentAccent = accents.find(a => a.id === accent) || accents[0];

  return (
    <div className="relative inline-flex items-center gap-1.5">
      {/* Light/Dark Toggle */}
      <button
        onClick={onToggleMode}
        className="p-1.5 sm:p-2 rounded-xl border app-border app-surface hover:app-surface-subtle transition-all text-slate-700 dark:text-slate-200 shadow-xs active:scale-95 flex items-center justify-center min-w-[34px] h-[34px]"
        title={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`}
        aria-label="Toggle dark mode"
      >
        {mode === 'light' ? (
          <Moon className="w-3.5 h-3.5 text-slate-700" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
        )}
      </button>

      {/* Accent Theme Swatch Menu */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-2 sm:px-2.5 py-1.5 rounded-xl border app-border app-surface hover:app-surface-subtle transition-all flex items-center gap-1.5 text-xs font-semibold shadow-xs active:scale-95 h-[34px]"
          title="Customize Theme"
        >
          <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          <span
            className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0 shadow-inner"
            style={{
              background: `linear-gradient(135deg, ${currentAccent.primary} 50%, ${currentAccent.secondary} 50%)`,
            }}
          />
          <span className="hidden sm:inline-block capitalize text-[11px]">{currentAccent.name}</span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-52 rounded-2xl border app-border app-surface shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="text-[11px] font-bold app-text-muted uppercase tracking-wider mb-2 px-1">
              Accent Theme Palette
            </div>
            <div className="grid grid-cols-2 gap-2">
              {accents.map((item) => {
                const isSelected = accent === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectAccent(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-2 p-2 rounded-xl text-xs font-medium transition-all text-left ${
                      isSelected
                        ? 'bg-slate-100 dark:bg-slate-800 font-bold border app-border ring-1 ring-black/5'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {/* Diagonal Split Swatch Circle */}
                    <span
                      className="w-5 h-5 rounded-full border border-black/10 shrink-0 shadow-sm relative flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.primary} 50%, ${item.secondary} 50%)`,
                      }}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white drop-shadow-md" />}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
