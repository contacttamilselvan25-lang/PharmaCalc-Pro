import { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Search, Star, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { addRecentSearch } from '../db/dexieDb';
import { SEARCH_SUGGESTIONS, searchCalculations } from './searchIndex';
import type { CategoryCode, DifficultyLevel } from '../types/pharma';

interface CommandPaletteProps {
  open: boolean;
  recentSearches: string[];
  favouriteIds: Set<string>;
  onClose: () => void;
  onSelectCalculation: (calcId: string) => void;
}

export function CommandPalette({
  open,
  recentSearches,
  favouriteIds,
  onClose,
  onSelectCalculation,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryCode | 'ALL'>('ALL');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'ALL'>('ALL');
  const [favOnly, setFavOnly] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
      setActiveIndex(0);
    }
  }, [open]);

  const results = useMemo(
    () =>
      searchCalculations(query, {
        category,
        difficulty,
        favouritesOnly: favOnly,
        favouriteIds,
      }).slice(0, 30),
    [query, category, difficulty, favOnly, favouriteIds],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category, difficulty, favOnly]);

  if (!open) return null;

  const choose = (calcId: string) => {
    if (query.trim()) {
      void addRecentSearch(query.trim());
    }
    onSelectCalculation(calcId);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      choose(results[activeIndex].id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-14 pb-8 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Global Calculation Search"
      onKeyDown={handleKeyDown}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        {/* Search input header */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-teal-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculation, formula, abbreviation (AUC, HLB, UV), or synonym..."
            aria-label="Search calculations"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--border-subtle)] px-2 py-0.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Esc
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryCode | 'ALL')}
            className="pharma-input px-2 py-1 text-xs"
          >
            <option value="ALL">All 20 Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}. {c.shortName}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'ALL')}
            className="pharma-input px-2 py-1 text-xs"
          >
            <option value="ALL">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button
            type="button"
            onClick={() => setFavOnly((f) => !f)}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 border ${
              favOnly
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>Favourites</span>
          </button>

          <span className="ml-auto text-[var(--text-muted)]">{results.length} matches</span>
        </div>

        {/* Recent & Quick Suggestions when query empty */}
        {!query && (
          <div className="border-b border-[var(--border-subtle)] px-4 py-2.5 space-y-2">
            {recentSearches.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="inline-flex items-center gap-1 text-[var(--text-muted)] mr-1">
                  <Clock className="h-3 w-3" /> Recent:
                </span>
                {recentSearches.slice(0, 5).map((rs) => (
                  <button
                    key={rs}
                    type="button"
                    onClick={() => setQuery(rs)}
                    className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)] hover:border-teal-500/50"
                  >
                    {rs}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[var(--text-muted)] mr-1">Try:</span>
              {SEARCH_SUGGESTIONS.slice(0, 8).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-full bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-[var(--text-secondary)] hover:text-teal-400"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results list */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--border-subtle)]">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center space-y-3">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No matching calculations found for "{query}".
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Try broader terms such as "half life", "UV", "tablet flow", "drug release", or clear active filters.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {SEARCH_SUGGESTIONS.slice(0, 5).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setCategory('ALL');
                      setDifficulty('ALL');
                      setFavOnly(false);
                      setQuery(s);
                    }}
                    className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs text-teal-400 hover:bg-[var(--accent-soft)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            results.map((calc, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={calc.id}
                  type="button"
                  onClick={() => choose(calc.id)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full px-4 py-3 text-left transition-colors ${
                    selected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-surface-elevated)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[11px] text-teal-400">{calc.id}</span>
                        <span className="text-sm font-semibold text-[var(--text-primary)]">{calc.name}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)] line-clamp-1">
                        {calc.shortDescription}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)] truncate">
                        {calc.formulaPlain}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="rounded-md bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {calc.subject}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{calc.difficulty}</span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
