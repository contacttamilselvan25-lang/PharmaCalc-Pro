import { useState } from 'react';
import { History, Menu, Moon, Search, Settings, Star, Sun, Zap } from 'lucide-react';
import type { HistoryEntry } from '../../db/dexieDb';
import { formatNumber } from '../../engine/unitConverter';
import type { AppPage } from '../../types/pharma';

interface TopNavProps {
  theme: 'dark' | 'light';
  recentHistory: HistoryEntry[];
  favouriteCount: number;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onNavigate: (page: AppPage) => void;
  onOpenCalculation: (calcId: string) => void;
  onToggleTheme: () => void;
}

export function TopNav({
  theme,
  recentHistory,
  favouriteCount,
  onOpenMobileMenu,
  onOpenSearch,
  onNavigate,
  onOpenCalculation,
  onToggleTheme,
}: TopNavProps) {
  const [recentOpen, setRecentOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] min-h-[40px] min-w-[40px] flex items-center justify-center"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex w-full max-w-md items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-sm text-[var(--text-muted)] hover:border-teal-500/50 transition-colors min-h-[38px]"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-4 w-4 shrink-0 text-teal-400" />
            <span className="truncate">Search calculations, formulas, abbreviations...</span>
          </span>
          <kbd className="hidden sm:inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px] font-mono text-[var(--text-muted)]">
            Ctrl K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onNavigate('calculations')}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors min-h-[36px]"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>Quick Calc</span>
        </button>

        {/* Recent Activity Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setRecentOpen((prev) => !prev)}
            aria-label="Recent activity"
            title="Recent activity"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] min-h-[36px]"
          >
            <History className="h-4 w-4" />
            <span className="hidden md:inline">Recent</span>
          </button>

          {recentOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setRecentOpen(false)} aria-hidden="true" />
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-xl z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border-subtle)]">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">Recent Calculations</span>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentOpen(false);
                      onNavigate('history');
                    }}
                    className="text-xs text-teal-400 hover:underline"
                  >
                    View all
                  </button>
                </div>
                {recentHistory.length === 0 ? (
                  <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                    No calculations recorded yet.
                  </p>
                ) : (
                  <div className="space-y-1.5 max-h-64 overflow-y-auto">
                    {recentHistory.slice(0, 6).map((item) => (
                      <button
                        key={item.id ?? `${item.calcId}-${item.timestamp}`}
                        type="button"
                        onClick={() => {
                          setRecentOpen(false);
                          onOpenCalculation(item.calcId);
                        }}
                        className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[var(--bg-surface-elevated)] transition-colors"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="truncate text-xs font-medium text-[var(--text-primary)]">
                            {item.calcName}
                          </div>
                          <div className="truncate text-[11px] text-[var(--text-muted)]">{item.subject}</div>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-teal-400 tabular-nums">
                          {formatNumber(item.resultValue, 3)} {item.resultUnit}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('favourites')}
          aria-label="Favourites"
          title="Favourites"
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] min-h-[36px]"
        >
          <Star className="h-4 w-4 text-amber-400" />
          <span className="hidden md:inline">Favourites</span>
          {favouriteCount > 0 && (
            <span className="rounded-full bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 text-[10px] font-semibold">
              {favouriteCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] min-h-[36px] min-w-[36px] flex items-center justify-center"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          aria-label="Settings"
          title="Settings"
          className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] min-h-[36px] min-w-[36px] flex items-center justify-center"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
